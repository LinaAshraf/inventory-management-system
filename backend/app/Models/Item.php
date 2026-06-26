<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Item extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'serial_number',
        'supplier_name',
        'supplier_phone',
        'supplier_email',
        'image_path',
        'price',
        'quantity',
        'low_stock_threshold',
        'last_low_stock_alert_at',
        'location',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'quantity' => 'integer',
        'low_stock_threshold' => 'integer',
        'last_low_stock_alert_at' => 'datetime',
    ];

    public function checkoutLogs(): HasMany
    {
        return $this->hasMany(CheckoutLog::class);
    }
}


