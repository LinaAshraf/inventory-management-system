<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inventory Reports</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        @page {
            margin: 0.5in;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background: linear-gradient(135deg, #030712 0%, #0F172A 100%);
            color: #F3F4F6;
            padding: 50px 40px;
            line-height: 1.6;
            min-height: 100vh;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        .header {
            margin-bottom: 50px;
            padding-bottom: 30px;
            border-bottom: 2px solid #1F2937;
        }
        .logo-container {
            margin-bottom: 25px;
            display: flex;
            align-items: center;
            gap: 15px;
        }
        .logo-container img {
            height: 90px;
            width: auto;
            max-width: 250px;
            filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
        }
        .header-text {
            flex: 1;
        }
        h1 {
            color: #000000;
            font-size: 36px;
            font-weight: 700;
            margin-bottom: 8px;
            letter-spacing: -0.5px;
        }
        .generated-date {
            color: #000000;
            font-size: 14px;
            margin-top: 5px;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .generated-date::before {
            content: "📅";
            font-size: 16px;
        }
        h2 {
            color: #000000;
            margin-top: 45px;
            margin-bottom: 25px;
            font-size: 24px;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        h2::before {
            content: "";
            width: 4px;
            height: 24px;
            background: linear-gradient(180deg, #4CAF50 0%, #45a049 100%);
            border-radius: 2px;
        }
        .summary-box {
            background: linear-gradient(135deg, #111827 0%, #030712 100%);
            border: 1px solid #1F2937;
            padding: 35px;
            border-radius: 12px;
            margin: 35px 0;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.5), 0 1px 3px rgba(0, 0, 0, 0.3);
        }
        .summary-box h2 {
            margin-top: 0;
            margin-bottom: 25px;
            font-size: 20px;
            color: #000000;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .summary-items {
            display: flex;
            justify-content: space-around;
            flex-wrap: wrap;
            gap: 30px;
        }
        .summary-item {
            text-align: center;
            padding: 20px;
            flex: 1;
            min-width: 180px;
            background: rgba(15, 23, 42, 0.8);
            border-radius: 8px;
            border: 1px solid rgba(31, 41, 55, 0.6);
            transition: transform 0.2s;
        }
        .summary-item:hover {
            transform: translateY(-2px);
            border-color: rgba(31, 41, 55, 0.8);
        }
        .summary-value {
            font-size: 32px;
            font-weight: 700;
            color: #4CAF50;
            margin-bottom: 8px;
            text-shadow: 0 2px 4px rgba(76, 175, 80, 0.2);
        }
        .summary-label {
            font-size: 13px;
            color: #000000;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            font-weight: 500;
        }
        .section {
            margin-bottom: 50px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 25px 0;
            background-color: #111827;
            border: 1px solid #1F2937;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.4);
        }
        thead {
            background: linear-gradient(135deg, #1F2937 0%, #111827 100%);
        }
        th, td {
            padding: 16px;
            text-align: left;
        }
        th {
            color: #000000;
            font-weight: 600;
            text-transform: uppercase;
            font-size: 11px;
            letter-spacing: 0.5px;
            border-bottom: 2px solid #4CAF50;
        }
        td {
            color: #D1D5DB;
            font-size: 14px;
            border-bottom: 1px solid #1F2937;
        }
        tbody tr {
            transition: background-color 0.2s;
        }
        tbody tr:hover {
            background-color: rgba(31, 41, 55, 0.3);
        }
        tbody tr:nth-child(even) {
            background-color: rgba(3, 7, 18, 0.6);
        }
        tbody tr:nth-child(even):hover {
            background-color: rgba(31, 41, 55, 0.4);
        }
        .empty-state {
            text-align: center;
            padding: 40px;
            color: #4B5563;
            font-style: italic;
            background-color: rgba(3, 7, 18, 0.5);
        }
        .footer {
            margin-top: 80px;
            padding-top: 30px;
            border-top: 2px solid #1F2937;
            font-size: 12px;
            color: #4B5563;
            text-align: center;
        }
        .footer p {
            margin: 5px 0;
        }
        @media print {
            body {
                background: #030712;
                padding: 20px;
            }
            .summary-item:hover {
                transform: none;
            }
            tbody tr:hover {
                background-color: transparent;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo-container">
                @php
                    $logoPath = public_path('logo.png');
                    if (file_exists($logoPath)) {
                        $logoData = base64_encode(file_get_contents($logoPath));
                        $logoMime = mime_content_type($logoPath);
                        $logoBase64 = "data:{$logoMime};base64,{$logoData}";
                    } else {
                        $logoBase64 = null;
                    }
                @endphp
                @if($logoBase64)
                    <img src="{{ $logoBase64 }}" alt="Company Logo">
                @endif
                <div class="header-text">
                    <h1>Inventory Reports</h1>
                    <p class="generated-date"><strong>Generated:</strong> {{ $generatedAt }}</p>
                </div>
            </div>
        </div>

        <div class="summary-box">
            <h2>Summary</h2>
            <div class="summary-items">
                <div class="summary-item">
                    <div class="summary-value">{{ number_format($summary['revenue'], 2) }} EGP</div>
                    <div class="summary-label">Total Revenue</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">{{ $summary['orders'] }}</div>
                    <div class="summary-label">Total Orders</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">{{ number_format($summary['avg_order'], 2) }} EGP</div>
                    <div class="summary-label">Average Order</div>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>Monthly Revenue</h2>
            <table>
                <thead>
                    <tr>
                        <th>Month</th>
                        <th style="text-align: right;">Revenue (EGP)</th>
                    </tr>
                </thead>
                <tbody>
                    @if(count($revenueData) > 0)
                        @foreach($revenueData as $row)
                        <tr>
                            <td>{{ date('F Y', strtotime($row->month . '-01')) }}</td>
                            <td style="text-align: right; font-weight: 500; color: #4CAF50;">{{ number_format($row->revenue, 2) }}</td>
                        </tr>
                        @endforeach
                    @else
                        <tr>
                            <td colspan="2" class="empty-state">No revenue data available</td>
                        </tr>
                    @endif
                </tbody>
            </table>
        </div>

        <div class="section">
            <h2>Sales by Category</h2>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th style="text-align: right;">Sales (EGP)</th>
                        <th style="text-align: right;">Percentage</th>
                    </tr>
                </thead>
                <tbody>
                    @if(count($categoryData) > 0)
                        @foreach($categoryData as $row)
                        <tr>
                            <td><strong>{{ $row['name'] }}</strong></td>
                            <td style="text-align: right; font-weight: 500; color: #4CAF50;">{{ number_format($row['sales'], 2) }}</td>
                            <td style="text-align: right; color: #9CA3AF;">{{ number_format($row['value'], 1) }}%</td>
                        </tr>
                        @endforeach
                    @else
                        <tr>
                            <td colspan="3" class="empty-state">No category data available</td>
                        </tr>
                    @endif
                </tbody>
            </table>
        </div>

        <div class="footer">
            <p><strong>Inventory Management System</strong></p>
            <p>This report was generated automatically on {{ $generatedAt }}</p>
        </div>
    </div>
</body>
</html>

