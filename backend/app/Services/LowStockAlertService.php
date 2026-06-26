<?php

namespace App\Services;

use App\Mail\LowStockAlert;
use App\Models\Item;
use App\Models\User;
use Illuminate\Mail\MailManager;
use Illuminate\Support\Facades\Mail;

class LowStockAlertService
{
    public function checkAndSendAlerts(Item $item): void
    {
        if ($item->quantity > $item->low_stock_threshold) {
            return;
        }

        $lastAlert = $item->last_low_stock_alert_at;
        if ($lastAlert && $lastAlert->isToday()) {
            return;
        }

        $users = User::query()
            ->where('low_stock_alerts_enabled', true)
            ->whereNotNull('email')
            ->where('email', '!=', '')
            ->get();

        if ($users->isEmpty()) {
            return;
        }

        foreach ($users as $user) {
            try {
                $fromEmail = $user->sender_email ?: config('mail.from.address');
                $fromName = config('mail.from.name');

                if ($user->sender_email && $user->mail_password) {
                    $host = 'smtp.gmail.com';
                    $port = 587;
                    $encryption = 'tls';
                    
                    $customConfig = [
                        'transport' => 'smtp',
                        'host' => $host,
                        'port' => $port,
                        'encryption' => $encryption,
                        'username' => $user->sender_email,
                        'password' => $user->mail_password,
                        'timeout' => config('mail.mailers.smtp.timeout'),
                    ];
                    
                    $mailManager = app('mail.manager');
                    $transport = $mailManager->createSymfonyTransport($customConfig);
                    $viewFactory = app('view');
                    $events = app('events');
                    
                    $mailer = new \Illuminate\Mail\Mailer(
                        'smtp_custom',
                        $viewFactory,
                        $transport,
                        $events
                    );
                    
                    $mailer->to($user->email)->send(
                        new LowStockAlert($item, $fromEmail, $fromName)
                    );
                } else {
                    if (config('mail.default') === 'log') {
                        \Log::warning("Cannot send email alert to {$user->email}: Mail driver is set to 'log' and no custom SMTP credentials provided.");
                        continue;
                    }
                    
                    Mail::to($user->email)->send(
                        new LowStockAlert($item, $fromEmail, $fromName)
                    );
                }
            } catch (\Exception $e) {
                \Log::error("Failed to send low stock alert to {$user->email}", [
                    'error' => $e->getMessage(),
                    'trace' => $e->getTraceAsString(),
                    'user_id' => $user->id,
                    'sender_email' => $user->sender_email,
                    'has_password' => !empty($user->mail_password),
                ]);
            }
        }

        $item->last_low_stock_alert_at = now();
        $item->save();
    }
}

