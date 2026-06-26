<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CheckoutLog;
use App\Models\Client;
use App\Models\Item;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function kpis(): JsonResponse
    {
        $data = Cache::remember('dashboard_kpis', 30, function () {
            $itemsStats = Item::query()
                ->selectRaw('
                    COUNT(*) as total_products,
                    COALESCE(SUM(quantity), 0) as total_stock,
                    SUM(CASE WHEN quantity = 0 THEN 1 ELSE 0 END) as out_of_stock,
                    SUM(CASE WHEN quantity > 0 AND quantity <= low_stock_threshold THEN 1 ELSE 0 END) as low_stock
                ')
                ->first();

            $totalCustomers = Client::query()->count();
            $totalCheckouts = CheckoutLog::query()->distinct('receipt_ref')->count('receipt_ref');

            return [
                'total_products' => (int) ($itemsStats->total_products ?? 0),
                'total_stock' => (int) ($itemsStats->total_stock ?? 0),
                'out_of_stock' => (int) ($itemsStats->out_of_stock ?? 0),
                'total_customers' => $totalCustomers,
                'total_checkouts' => $totalCheckouts,
                'low_stock' => (int) ($itemsStats->low_stock ?? 0),
            ];
        });

        return response()->json($data);
    }

    public function topClientsBySales(): JsonResponse
    {
        $topClients = Cache::remember('dashboard_top_clients', 60, function () {
            return CheckoutLog::query()
                ->join('clients', 'checkout_logs.client_id', '=', 'clients.id')
                ->select([
                    'clients.id',
                    'clients.name',
                    DB::raw('SUM(checkout_logs.total_price) as total_sales'),
                ])
                ->groupBy('clients.id', 'clients.name')
                ->orderByDesc('total_sales')
                ->limit(10)
                ->get()
                ->map(function ($client) {
                    return [
                        'id' => $client->id,
                        'name' => $client->name,
                        'sales' => (float) $client->total_sales,
                    ];
                });
        });

        return response()->json($topClients);
    }
}


