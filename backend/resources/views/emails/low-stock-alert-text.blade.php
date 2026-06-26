⚠ LOW STOCK ALERT
------------------------------
Item: {{ $item->name }}
Current quantity: {{ $item->quantity }}
Threshold: {{ $item->low_stock_threshold }}
@if($item->location)
Location: {{ $item->location }}
@endif
@if($item->price)
Price: ${{ number_format($item->price, 2) }}
@endif

@if($item->supplier_name || $item->supplier_phone || $item->supplier_email)
Supplier Info:
@if($item->supplier_name)
Name: {{ $item->supplier_name }}
@endif
@if($item->supplier_phone)
Phone: {{ $item->supplier_phone }}
@endif
@if($item->supplier_email)
Email: {{ $item->supplier_email }}
@endif
@endif

This is an automated alert from your Inventory Management System.
Time: {{ now()->format('Y-m-d H:i:s') }}

