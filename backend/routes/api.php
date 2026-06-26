<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CheckoutController;
use App\Http\Controllers\Api\ClientsController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\FilesController;
use App\Http\Controllers\Api\ItemsController;
use App\Http\Controllers\Api\OrdersController;
use App\Http\Controllers\Api\ReportsController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| These routes are loaded by Laravel with the "api" middleware group and the
| "/api" prefix (configured in bootstrap/app.php via ->withRouting(api: ...)).
|
*/

Route::prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
    Route::post('forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('reset-password', [AuthController::class, 'resetPassword']);
    Route::get('me', [AuthController::class, 'me'])->middleware('jwt');
    Route::patch('me', [AuthController::class, 'updateMe'])->middleware('jwt');
    Route::post('logout', [AuthController::class, 'logout'])->middleware('jwt');
});

Route::middleware('jwt')->group(function () {
    Route::get('dashboard/kpis', [DashboardController::class, 'kpis']);
    Route::get('dashboard/top-clients-by-sales', [DashboardController::class, 'topClientsBySales']);

    Route::apiResource('items', ItemsController::class)->except(['update']);
    Route::match(['put', 'post'], 'items/{item}', [ItemsController::class, 'update']);
    Route::apiResource('clients', ClientsController::class);

    Route::post('checkout', [CheckoutController::class, 'checkout']);

    Route::get('orders', [OrdersController::class, 'index']);
    Route::get('orders/{receiptRef}', [OrdersController::class, 'show']);

    Route::get('reports/summary', [ReportsController::class, 'summary']);
    Route::get('reports/revenue-by-month', [ReportsController::class, 'revenueByMonth']);
    Route::get('reports/sales-by-category', [ReportsController::class, 'salesByCategory']);
    Route::post('reports/export-pdf', [ReportsController::class, 'exportPdf']);

    Route::get('files', [FilesController::class, 'index']);
    Route::post('files', [FilesController::class, 'store']);
});


