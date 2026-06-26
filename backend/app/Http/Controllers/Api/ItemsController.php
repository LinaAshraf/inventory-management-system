<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Item;
use App\Models\File;
use App\Services\LowStockAlertService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ItemsController extends Controller
{
    public function __construct(private readonly LowStockAlertService $alertService)
    {
    }

    public function index(Request $request): JsonResponse
    {
        $search = trim((string) $request->query('search', ''));

        $query = Item::query()->orderByDesc('id');
        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('serial_number', 'like', "%{$search}%")
                    ->orWhere('supplier_name', 'like', "%{$search}%")
                    ->orWhere('location', 'like', "%{$search}%");
            });
        }

        $items = $query->paginate((int) $request->query('per_page', 20));

        return response()->json($items);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'serial_number' => ['nullable', 'string', 'max:100'],
            'supplier_name' => ['nullable', 'string', 'max:150'],
            'supplier_phone' => ['nullable', 'string', 'max:50'],
            'supplier_email' => ['nullable', 'string', 'email', 'max:150'],
            'image_path' => ['nullable', 'string', 'max:255'],
            'image_file' => ['nullable', 'file', 'image', 'max:5120'],
            'price' => ['required', 'numeric', 'min:0'],
            'quantity' => ['required', 'integer', 'min:0'],
            'low_stock_threshold' => ['required', 'integer', 'min:0'],
            'location' => ['nullable', 'string', 'max:255'],
        ]);

        if ($request->hasFile('image_file')) {
            $uploaded = $request->file('image_file');
            $path = Storage::disk('public')->putFile('item-images', $uploaded);
            
            $file = File::create([
                'user_id' => $request->user()->id,
                'original_name' => $uploaded->getClientOriginalName(),
                'storage_path' => $path,
                'mime_type' => (string) $uploaded->getClientMimeType(),
                'size_bytes' => (int) $uploaded->getSize(),
            ]);
            
            $validated['image_path'] = url('/public-files/'.$file->id);
        }

        unset($validated['image_file']);
        $item = Item::create($validated);

        $this->alertService->checkAndSendAlerts($item);

        return response()->json($item, 201);
    }

    public function show(Item $item): JsonResponse
    {
        return response()->json($item);
    }

    public function update(Request $request, Item $item): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:100'],
            'serial_number' => ['sometimes', 'nullable', 'string', 'max:100'],
            'supplier_name' => ['sometimes', 'nullable', 'string', 'max:150'],
            'supplier_phone' => ['sometimes', 'nullable', 'string', 'max:50'],
            'supplier_email' => ['sometimes', 'nullable', 'string', 'email', 'max:150'],
            'image_path' => ['sometimes', 'nullable', 'string', 'max:255'],
            'image_file' => ['sometimes', 'file', 'image', 'max:5120'],
            'price' => ['sometimes', 'required', 'numeric', 'min:0'],
            'quantity' => ['sometimes', 'required', 'integer', 'min:0'],
            'low_stock_threshold' => ['sometimes', 'required', 'integer', 'min:0'],
            'last_low_stock_alert_at' => ['sometimes', 'nullable', 'date'],
            'location' => ['sometimes', 'nullable', 'string', 'max:255'],
        ]);

        if ($request->hasFile('image_file')) {
            $uploaded = $request->file('image_file');
            $path = Storage::disk('public')->putFile('item-images', $uploaded);
            
            $file = File::create([
                'user_id' => $request->user()->id,
                'original_name' => $uploaded->getClientOriginalName(),
                'storage_path' => $path,
                'mime_type' => (string) $uploaded->getClientMimeType(),
                'size_bytes' => (int) $uploaded->getSize(),
            ]);
            
            $validated['image_path'] = url('/public-files/'.$file->id);
        }

        unset($validated['image_file']);
        $oldQuantity = $item->quantity;
        $item->fill($validated)->save();

        if (isset($validated['quantity']) && $validated['quantity'] !== $oldQuantity) {
            $this->alertService->checkAndSendAlerts($item);
        }

        return response()->json($item);
    }

    public function destroy(Item $item): JsonResponse
    {
        $item->delete();

        return response()->json(['deleted' => true]);
    }
}


