<?php

use App\Http\Controllers\ProfileController;
use App\Models\File as StoredFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;

Route::get('/', function () {
    return view('welcome');
});

Route::options('/public-files/{id}', function () {
    return response('', 200, [
        'Access-Control-Allow-Origin' => '*',
        'Access-Control-Allow-Methods' => 'GET, OPTIONS',
        'Access-Control-Allow-Headers' => 'Content-Type, Authorization',
        'Access-Control-Max-Age' => '86400',
    ]);
});

Route::get('/public-files/{id}', function ($id) {
    try {
        $file = StoredFile::find($id);
        
        if (!$file) {
            \Log::warning("File not found in database: ID {$id}");
            abort(404, 'File not found in database');
        }

        $storagePath = $file->storage_path;
        
        if (empty($storagePath) || $storagePath === '1' || !is_string($storagePath)) {
            \Log::error("Invalid storage_path for file ID {$id}: '{$storagePath}'");
            abort(404, 'Invalid file path in database');
        }

        $storagePath = str_replace('\\', '/', $storagePath);
        $absolutePath = Storage::disk('public')->path($storagePath);

        if (!is_file($absolutePath)) {
            \Log::warning("File not found on disk: {$absolutePath} (ID: {$id}, storage_path: {$file->storage_path})");
            abort(404, 'File does not exist on disk: ' . $storagePath);
        }

        $mimeType = $file->mime_type;
        
        // CORS headers for cross-origin requests
        $corsHeaders = [
            'Access-Control-Allow-Origin' => '*',
            'Access-Control-Allow-Methods' => 'GET, OPTIONS',
            'Access-Control-Allow-Headers' => 'Content-Type, Authorization',
        ];
        
        if ($mimeType === 'text/csv') {
            return response()->download($absolutePath, $file->original_name, array_merge([
                'Content-Type' => 'text/csv',
                'Content-Disposition' => 'attachment; filename="' . $file->original_name . '"',
            ], $corsHeaders));
        }
        
        if ($mimeType === 'text/html') {
            return response()->download($absolutePath, $file->original_name, array_merge([
                'Content-Type' => 'text/html; charset=utf-8',
                'Content-Disposition' => 'attachment; filename="' . $file->original_name . '"',
                'Cache-Control' => 'no-cache, no-store, must-revalidate',
                'Pragma' => 'no-cache',
                'Expires' => '0',
            ], $corsHeaders));
        }
        
        if ($mimeType === 'application/pdf') {
            return response()->download($absolutePath, $file->original_name, array_merge([
                'Content-Type' => 'application/pdf',
                'Content-Disposition' => 'attachment; filename="' . $file->original_name . '"',
                'Cache-Control' => 'no-cache, no-store, must-revalidate',
                'Pragma' => 'no-cache',
                'Expires' => '0',
            ], $corsHeaders));
        }

        return response()->file($absolutePath, array_merge([
            'Content-Type' => $mimeType,
        ], $corsHeaders));
    } catch (\Illuminate\Http\Exceptions\HttpResponseException $e) {
        throw $e;
    } catch (\Exception $e) {
        \Log::error("Error serving file ID {$id}: " . $e->getMessage() . "\n" . $e->getTraceAsString());
        abort(500, 'Error serving file: ' . $e->getMessage());
    }
})->name('public-files.show');

Route::get('/dashboard', function () {
    return view('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Database viewer (only for local development)
Route::get('/db-viewer', function () {
    if (!app()->environment('local')) {
        abort(403, 'Database viewer only available in local environment');
    }
    
    $tables = DB::select('SHOW TABLES');
    $tableKey = 'Tables_in_' . config('database.connections.mysql.database');
    $tableData = [];
    
    foreach ($tables as $table) {
        $tableName = $table->$tableKey;
        $rows = DB::table($tableName)->get();
        $tableData[$tableName] = $rows;
    }
    
    return view('db-viewer', [
        'tables' => array_keys($tableData),
        'tableData' => $tableData,
        'database' => config('database.connections.mysql.database'),
    ]);
})->name('db-viewer');

require __DIR__.'/auth.php';
