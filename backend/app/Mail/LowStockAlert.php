<?php

namespace App\Mail;

use App\Models\Item;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class LowStockAlert extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public Item $item,
        public ?string $fromEmail = null,
        public ?string $fromName = null
    ) {
    }

    public function envelope(): Envelope
    {
        $envelope = new Envelope(
            subject: "Low Stock Alert: {$this->item->name}",
        );

        // Use custom from address if provided, otherwise use default from config
        if ($this->fromEmail) {
            $envelope->from($this->fromEmail, $this->fromName ?? config('mail.from.name'));
        }

        return $envelope;
    }

    public function content(): Content
    {
        $lines = [];
        $lines[] = "⚠ LOW STOCK ALERT";
        $lines[] = "------------------------------";
        $lines[] = "Item: {$this->item->name}";
        $lines[] = "Current quantity: {$this->item->quantity}";
        $lines[] = "Threshold: {$this->item->low_stock_threshold}";

        if ($this->item->supplier_name || $this->item->supplier_phone || $this->item->supplier_email) {
            $lines[] = "";
            $lines[] = "Supplier Info:";
            if ($this->item->supplier_name) {
                $lines[] = "Name: {$this->item->supplier_name}";
            }
            if ($this->item->supplier_phone) {
                $lines[] = "Phone: {$this->item->supplier_phone}";
            }
            if ($this->item->supplier_email) {
                $lines[] = "Email: {$this->item->supplier_email}";
            }
        }

        $body = implode("\n", $lines);

        return new Content(
            view: 'emails.low-stock-alert',
            text: 'emails.low-stock-alert-text',
            with: [
                'item' => $this->item,
                'body' => $body,
            ],
        );
    }
}

