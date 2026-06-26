<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\File;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class FilesController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $files = File::query()
            ->where('user_id', $request->user()->id)
            ->orderByDesc('id')
            ->paginate((int) $request->query('per_page', 20));

        return response()->json($files);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'file' => ['required', 'file', 'max:10240'],
        ]);

        $uploaded = $validated['file'];

        $path = Storage::disk('public')->putFile('uploads', $uploaded);

        $file = File::create([
            'user_id' => $request->user()->id,
            'original_name' => $uploaded->getClientOriginalName(),
            'storage_path' => $path,
            'mime_type' => (string) $uploaded->getClientMimeType(),
            'size_bytes' => (int) $uploaded->getSize(),
        ]);

        return response()->json([
            'id' => $file->id,
            'user_id' => $file->user_id,
            'original_name' => $file->original_name,
            'storage_path' => $file->storage_path,
            'mime_type' => $file->mime_type,
            'size_bytes' => $file->size_bytes,
            'created_at' => $file->created_at,
            'public_url' => url('/public-files/'.$file->id),
        ], 201);
    }
}


