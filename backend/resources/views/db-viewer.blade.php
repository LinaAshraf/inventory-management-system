<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Database Viewer - {{ $database }}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: #1a1a1a;
            color: #e0e0e0;
            padding: 20px;
        }
        .container {
            max-width: 1400px;
            margin: 0 auto;
        }
        h1 {
            color: #fff;
            margin-bottom: 10px;
            font-size: 28px;
        }
        .database-name {
            color: #888;
            margin-bottom: 30px;
            font-size: 14px;
        }
        .tables-list {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 1px solid #333;
        }
        .table-link {
            padding: 8px 16px;
            background: #2a2a2a;
            color: #4CAF50;
            text-decoration: none;
            border-radius: 4px;
            transition: background 0.2s;
        }
        .table-link:hover {
            background: #3a3a3a;
        }
        .table-section {
            margin-bottom: 40px;
        }
        .table-title {
            color: #4CAF50;
            font-size: 20px;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 2px solid #4CAF50;
        }
        .row-count {
            color: #888;
            font-size: 14px;
            margin-left: 10px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            background: #2a2a2a;
            border-radius: 8px;
            overflow: hidden;
        }
        th {
            background: #1a1a1a;
            color: #4CAF50;
            padding: 12px;
            text-align: left;
            font-weight: 600;
            border-bottom: 2px solid #333;
        }
        td {
            padding: 10px 12px;
            border-bottom: 1px solid #333;
        }
        tr:hover {
            background: #333;
        }
        .empty {
            text-align: center;
            padding: 40px;
            color: #888;
        }
        .json-cell {
            font-family: 'Courier New', monospace;
            font-size: 12px;
            color: #ffa500;
            word-break: break-all;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>📊 Database Viewer</h1>
        <div class="database-name">Database: <strong>{{ $database }}</strong></div>
        
        <div class="tables-list">
            @foreach($tables as $table)
                <a href="#table-{{ $table }}" class="table-link">{{ $table }}</a>
            @endforeach
        </div>
        
        @foreach($tableData as $tableName => $rows)
            <div class="table-section" id="table-{{ $tableName }}">
                <div class="table-title">
                    📋 {{ $tableName }}
                    <span class="row-count">({{ count($rows) }} rows)</span>
                </div>
                
                @if(count($rows) > 0)
                    <table>
                        <thead>
                            <tr>
                                @foreach(array_keys((array)$rows[0]) as $column)
                                    <th>{{ $column }}</th>
                                @endforeach
                            </tr>
                        </thead>
                        <tbody>
                            @foreach($rows as $row)
                                <tr>
                                    @foreach((array)$row as $value)
                                        <td class="{{ is_string($value) && (str_starts_with($value, '{') || str_starts_with($value, '[')) ? 'json-cell' : '' }}">
                                            {{ $value === null ? '<em>NULL</em>' : (is_bool($value) ? ($value ? 'true' : 'false') : $value) }}
                                        </td>
                                    @endforeach
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                @else
                    <div class="empty">No data in this table</div>
                @endif
            </div>
        @endforeach
    </div>
</body>
</html>


