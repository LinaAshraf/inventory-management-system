<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CheckoutLog;
use App\Models\Item;
use App\Services\LowStockAlertService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CheckoutController extends Controller
{
    public function __construct(private readonly LowStockAlertService $alertService)
    {
    }

    public function checkout(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'client_id' => ['required', 'integer', 'exists:clients,id'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.item_id' => ['required', 'integer', 'exists:items,id'],
            'items.*.quantity' => ['required', 'integer', 'min:1'],
        ]);

        $highestNumber = CheckoutLog::query()
            ->where('receipt_ref', 'like', 'REC-%')
            ->selectRaw('CAST(SUBSTRING_INDEX(receipt_ref, "-", -1) AS UNSIGNED) as receipt_num')
            ->orderByDesc('receipt_num')
            ->value('receipt_num');
        
        $nextNumber = ($highestNumber ? (int) $highestNumber : 0) + 1;
        $receiptRef = 'REC-' . str_pad($nextNumber, 6, '0', STR_PAD_LEFT);
        $now = now();

        $result = DB::transaction(function () use ($validated, $receiptRef, $request, $now) {
            $userId = (int) $request->user()->id;
            $clientId = (int) $validated['client_id'];

            $lines = [];
            $total = 0.0;

            foreach ($validated['items'] as $line) {
                $itemId = (int) $line['item_id'];
                $qty = (int) $line['quantity'];

                $item = Item::query()->lockForUpdate()->findOrFail($itemId);

                if ($item->quantity < $qty) {
                    throw new HttpResponseException(response()->json([
                        'message' => 'Insufficient stock',
                        'item_id' => $itemId,
                        'available' => $item->quantity,
                        'requested' => $qty,
                    ], 422));
                }

                $priceEach = (float) $item->price;
                $lineTotal = $priceEach * $qty;

                CheckoutLog::create([
                    'user_id' => $userId,
                    'client_id' => $clientId,
                    'receipt_ref' => $receiptRef,
                    'item_id' => $itemId,
                    'quantity' => $qty,
                    'price_each' => $priceEach,
                    'total_price' => $lineTotal,
                    'created_at' => $now,
                ]);

                $item->quantity = $item->quantity - $qty;
                $item->save();

                $this->alertService->checkAndSendAlerts($item);

                $lines[] = [
                    'item_id' => $itemId,
                    'name' => $item->name,
                    'quantity' => $qty,
                    'price_each' => $priceEach,
                    'total_price' => $lineTotal,
                ];

                $total += $lineTotal;
            }

            return [
                'receipt_ref' => $receiptRef,
                'total' => round($total, 2),
                'lines' => $lines,
            ];
        });

        Cache::forget('dashboard_kpis');
        Cache::forget('reports_summary');
        Cache::forget('reports_revenue_by_month');
        Cache::forget('reports_sales_by_category');
        Cache::forget('dashboard_top_clients');
        for ($i = 1; $i <= 5; $i++) {
            Cache::forget("orders_list_page_{$i}_per_page_20");
        }

        return response()->json($result, 201);
    }
}


