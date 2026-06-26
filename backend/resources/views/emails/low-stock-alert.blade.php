<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Low Stock Alert</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
    <div style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin-bottom: 20px;">
        <h2 style="margin: 0; color: #856404;">⚠ LOW STOCK ALERT</h2>
    </div>

    <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin-bottom: 20px;">
        <h3 style="margin-top: 0; color: #212529;">{{ $item->name }}</h3>
        
        <table style="width: 100%; border-collapse: collapse;">
            <tr>
                <td style="padding: 8px 0; font-weight: bold; width: 150px;">Current Quantity:</td>
                <td style="padding: 8px 0; color: #dc3545; font-size: 18px; font-weight: bold;">{{ $item->quantity }}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; font-weight: bold;">Threshold:</td>
                <td style="padding: 8px 0;">{{ $item->low_stock_threshold }}</td>
            </tr>
            @if($item->location)
            <tr>
                <td style="padding: 8px 0; font-weight: bold;">Location:</td>
                <td style="padding: 8px 0;">{{ $item->location }}</td>
            </tr>
            @endif
            @if($item->price)
            <tr>
                <td style="padding: 8px 0; font-weight: bold;">Price:</td>
                <td style="padding: 8px 0;">${{ number_format($item->price, 2) }}</td>
            </tr>
            @endif
        </table>
    </div>

    @if($item->supplier_name || $item->supplier_phone || $item->supplier_email)
    <div style="background-color: #e7f3ff; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
        <h4 style="margin-top: 0; color: #004085;">Supplier Information</h4>
        <table style="width: 100%; border-collapse: collapse;">
            @if($item->supplier_name)
            <tr>
                <td style="padding: 5px 0; font-weight: bold; width: 100px;">Name:</td>
                <td style="padding: 5px 0;">{{ $item->supplier_name }}</td>
            </tr>
            @endif
            @if($item->supplier_phone)
            <tr>
                <td style="padding: 5px 0; font-weight: bold;">Phone:</td>
                <td style="padding: 5px 0;">{{ $item->supplier_phone }}</td>
            </tr>
            @endif
            @if($item->supplier_email)
            <tr>
                <td style="padding: 5px 0; font-weight: bold;">Email:</td>
                <td style="padding: 5px 0;"><a href="mailto:{{ $item->supplier_email }}" style="color: #0066cc;">{{ $item->supplier_email }}</a></td>
            </tr>
            @endif
        </table>
    </div>
    @endif

    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6; color: #6c757d; font-size: 12px;">
        <p style="margin: 0;">This is an automated alert from your Inventory Management System.</p>
        <p style="margin: 5px 0 0 0;">Time: {{ now()->format('Y-m-d H:i:s') }}</p>
    </div>
</body>
</html>

