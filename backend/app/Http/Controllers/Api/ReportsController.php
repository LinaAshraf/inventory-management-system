<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CheckoutLog;
use App\Models\File;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class ReportsController extends Controller
{
    public function summary(): JsonResponse
    {
        $data = Cache::remember('reports_summary', 60, function () {
            $revenue = (float) CheckoutLog::query()->sum('total_price');
            $orders = (int) CheckoutLog::query()->distinct('receipt_ref')->count('receipt_ref');
            $avgOrder = $orders > 0 ? ($revenue / $orders) : 0.0;

            return [
                'revenue' => round($revenue, 2),
                'orders' => $orders,
                'avg_order' => round($avgOrder, 2),
            ];
        });

        return response()->json($data);
    }

    public function revenueByMonth(): JsonResponse
    {
        $rows = Cache::remember('reports_revenue_by_month', 60, function () {
            return CheckoutLog::query()
                ->select([
                    DB::raw("DATE_FORMAT(created_at, '%Y-%m') as month"),
                    DB::raw('SUM(total_price) as revenue'),
                ])
                ->groupBy(DB::raw("DATE_FORMAT(created_at, '%Y-%m')"))
                ->orderBy(DB::raw("DATE_FORMAT(created_at, '%Y-%m')"))
                ->get();
        });

        return response()->json($rows);
    }

    public function salesByCategory(): JsonResponse
    {
        $categories = Cache::remember('reports_sales_by_category', 60, function () {
            $sales = CheckoutLog::query()
                ->join('items', 'checkout_logs.item_id', '=', 'items.id')
                ->select([
                    DB::raw('COALESCE(items.supplier_name, "Other") as category'),
                    DB::raw('SUM(checkout_logs.total_price) as total_sales'),
                ])
                ->groupBy('items.supplier_name')
                ->orderByDesc('total_sales')
                ->get();

            $totalSales = (float) $sales->sum('total_sales');
            
            return $sales->map(function ($item) use ($totalSales) {
                $categoryName = $item->category ?: 'Other';
                $percentage = $totalSales > 0 ? ($item->total_sales / $totalSales) * 100 : 0;
                return [
                    'name' => $categoryName,
                    'value' => round($percentage, 1),
                    'sales' => round((float) $item->total_sales, 2),
                ];
            });
        });

        return response()->json($categories);
    }

    public function exportPdf(Request $request)
    {
        $summary = Cache::remember('reports_summary', 60, function () {
            $revenue = (float) CheckoutLog::query()->sum('total_price');
            $orders = (int) CheckoutLog::query()->distinct('receipt_ref')->count('receipt_ref');
            $avgOrder = $orders > 0 ? ($revenue / $orders) : 0.0;

            return [
                'revenue' => round($revenue, 2),
                'orders' => $orders,
                'avg_order' => round($avgOrder, 2),
            ];
        });

        $revenueData = Cache::remember('reports_revenue_by_month', 60, function () {
            return CheckoutLog::query()
                ->select([
                    DB::raw("DATE_FORMAT(created_at, '%Y-%m') as month"),
                    DB::raw('SUM(total_price) as revenue'),
                ])
                ->groupBy(DB::raw("DATE_FORMAT(created_at, '%Y-%m')"))
                ->orderBy(DB::raw("DATE_FORMAT(created_at, '%Y-%m')"))
                ->get();
        });

        $categoryData = Cache::remember('reports_sales_by_category', 60, function () {
            $sales = CheckoutLog::query()
                ->join('items', 'checkout_logs.item_id', '=', 'items.id')
                ->select([
                    DB::raw('COALESCE(items.supplier_name, "Other") as category'),
                    DB::raw('SUM(checkout_logs.total_price) as total_sales'),
                ])
                ->groupBy('items.supplier_name')
                ->orderByDesc('total_sales')
                ->get();

            $totalSales = (float) $sales->sum('total_sales');
            
            return $sales->map(function ($item) use ($totalSales) {
                $categoryName = $item->category ?: 'Other';
                $percentage = $totalSales > 0 ? ($item->total_sales / $totalSales) * 100 : 0;
                return [
                    'name' => $categoryName,
                    'value' => round($percentage, 1),
                    'sales' => round((float) $item->total_sales, 2),
                ];
            });
        });

        $html = view('reports.pdf', [
            'summary' => $summary,
            'revenueData' => $revenueData,
            'categoryData' => $categoryData,
            'generatedAt' => now()->format('Y-m-d H:i:s'),
        ])->render();

        $pdf = Pdf::loadHtml($html);
        $pdf->setPaper('a4', 'portrait');
        $pdfContent = $pdf->output();

        $filename = 'reports_' . now()->format('Y-m-d_His') . '.pdf';
        $relativePath = 'reports/' . $filename;
        $saved = Storage::disk('public')->put($relativePath, $pdfContent);
        
        if (!$saved) {
            return response()->json(['message' => 'Failed to save file'], 500);
        }
        
        $path = $relativePath;

        $file = File::create([
            'user_id' => $request->user()->id,
            'original_name' => $filename,
            'storage_path' => $path,
            'mime_type' => 'application/pdf',
            'size_bytes' => strlen($pdfContent),
        ]);

        return response()->json([
            'message' => 'Report exported successfully',
            'file_id' => $file->id,
            'download_url' => url('/public-files/' . $file->id),
        ]);
    }
}


