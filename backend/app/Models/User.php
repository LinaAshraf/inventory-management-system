<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'alert_email',
        'low_stock_alerts_enabled',
        'sender_email',
        'mail_password',
        'password_hash',
    ];

    protected $hidden = [
        'password_hash',
        'mail_password',
        'remember_token',
    ];

    public function getAuthPasswordName(): string
    {
        return 'password_hash';
    }

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password_hash' => 'hashed',
        ];
    }

    public function getMailPasswordAttribute(?string $value): ?string
    {
        if ($value === null) {
            return null;
        }
        try {
            return decrypt($value);
        } catch (\Exception $e) {
            return null;
        }
    }

    public function setMailPasswordAttribute(?string $value): void
    {
        if ($value === null || $value === '') {
            $this->attributes['mail_password'] = null;
            return;
        }
        $value = str_replace(' ', '', $value);
        $this->attributes['mail_password'] = encrypt($value);
    }

    public function checkoutLogs(): HasMany
    {
        return $this->hasMany(CheckoutLog::class);
    }

    public function files(): HasMany
    {
        return $this->hasMany(File::class);
    }
}
