<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CheckoutLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class OrdersController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $perPage = (int) $request->query('per_page', 20);
        $page = (int) $request->query('page', 1);
        
        $cacheKey = "orders_list_page_{$page}_per_page_{$perPage}";
        $orders = Cache::remember($cacheKey, 30, function () use ($perPage) {
            return CheckoutLog::query()
                ->select([
                    'receipt_ref',
                    'client_id',
                    'user_id',
                    DB::raw('SUM(total_price) as total'),
                    DB::raw('SUM(quantity) as total_items'),
                    DB::raw('MAX(created_at) as created_at'),
                ])
                ->with(['user:id,name'])
                ->groupBy('receipt_ref', 'client_id', 'user_id')
                ->orderByDesc(DB::raw('MAX(created_at)'))
                ->paginate($perPage);
        });

        $orders->getCollection()->transform(function ($order) {
            $order->user_name = $order->user?->name ?? 'Unknown';
            return $order;
        });

        return response()->json($orders);
    }

    public function show(string $receiptRef): JsonResponse
    {
        $logs = CheckoutLog::query()
            ->with(['item:id,name,price', 'client:id,name,email,phone,address', 'user:id,name'])
            ->where('receipt_ref', $receiptRef)
            ->orderBy('id')
            ->get();

        if ($logs->isEmpty()) {
            return response()->json(['message' => 'Not found'], 404);
        }

        $total = (float) $logs->sum('total_price');
        $createdAt = $logs->max('created_at');
        $firstLog = $logs->first();

        return response()->json([
            'receipt_ref' => $receiptRef,
            'client' => $firstLog->client,
            'user' => $firstLog->user ? [
                'id' => $firstLog->user->id,
                'name' => $firstLog->user->name,
            ] : null,
            'created_at' => $createdAt,
            'total' => round($total, 2),
            'lines' => $logs->map(function (CheckoutLog $log) {
                return [
                    'item_id' => $log->item_id,
                    'item_name' => $log->item?->name,
                    'quantity' => $log->quantity,
                    'price_each' => $log->price_each,
                    'total_price' => $log->total_price,
                ];
            })->values(),
        ]);
    }
}


