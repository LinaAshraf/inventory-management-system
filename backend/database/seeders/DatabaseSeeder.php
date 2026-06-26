<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Item;
use App\Models\Client;
use App\Models\CheckoutLog;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Clear existing data (optional - comment out if you want to keep existing data)
        // CheckoutLog::query()->delete();
        // Item::query()->delete();
        // Client::query()->delete();
        // User::query()->where('email', '!=', 'test@example.com')->delete();

        // Create test users
        $users = [
            User::firstOrCreate(
                ['email' => 'test@example.com'],
                [
                    'name' => 'Test User',
                    'password_hash' => Hash::make('password'),
                ]
            ),
            User::firstOrCreate(
                ['email' => 'admin@inventory.com'],
                [
                    'name' => 'Admin User',
                    'password_hash' => Hash::make('password'),
                ]
            ),
            User::firstOrCreate(
                ['email' => 'manager@inventory.com'],
                [
                    'name' => 'Manager User',
                    'password_hash' => Hash::make('password'),
                ]
            ),
        ];

        // Create suppliers/categories
        $suppliers = [
            ['name' => 'Tech Supplies Co.', 'phone' => '+1-555-0101', 'email' => 'contact@techsupplies.com'],
            ['name' => 'Office Depot', 'phone' => '+1-555-0102', 'email' => 'sales@officedepot.com'],
            ['name' => 'Electronics Plus', 'phone' => '+1-555-0103', 'email' => 'info@electronicsplus.com'],
            ['name' => 'Furniture World', 'phone' => '+1-555-0104', 'email' => 'orders@furnitureworld.com'],
            ['name' => 'Stationery Hub', 'phone' => '+1-555-0105', 'email' => 'hello@stationeryhub.com'],
        ];

        // Create items
        $items = [
            // Tech Supplies Co.
            ['name' => 'Wireless Mouse', 'supplier_name' => $suppliers[0]['name'], 'supplier_phone' => $suppliers[0]['phone'], 'supplier_email' => $suppliers[0]['email'], 'price' => 29.99, 'quantity' => 45, 'low_stock_threshold' => 10, 'location' => 'A1-B2'],
            ['name' => 'USB-C Cable', 'supplier_name' => $suppliers[0]['name'], 'supplier_phone' => $suppliers[0]['phone'], 'supplier_email' => $suppliers[0]['email'], 'price' => 12.50, 'quantity' => 120, 'low_stock_threshold' => 20, 'location' => 'A1-B3'],
            ['name' => 'Keyboard', 'supplier_name' => $suppliers[0]['name'], 'supplier_phone' => $suppliers[0]['phone'], 'supplier_email' => $suppliers[0]['email'], 'price' => 79.99, 'quantity' => 25, 'low_stock_threshold' => 5, 'location' => 'A1-B4'],
            ['name' => 'Monitor 24"', 'supplier_name' => $suppliers[0]['name'], 'supplier_phone' => $suppliers[0]['phone'], 'supplier_email' => $suppliers[0]['email'], 'price' => 199.99, 'quantity' => 15, 'low_stock_threshold' => 3, 'location' => 'A2-B1'],
            ['name' => 'Webcam HD', 'supplier_name' => $suppliers[0]['name'], 'supplier_phone' => $suppliers[0]['phone'], 'supplier_email' => $suppliers[0]['email'], 'price' => 49.99, 'quantity' => 8, 'low_stock_threshold' => 5, 'location' => 'A2-B2'],
            
            // Office Depot
            ['name' => 'Printer Paper A4', 'supplier_name' => $suppliers[1]['name'], 'supplier_phone' => $suppliers[1]['phone'], 'supplier_email' => $suppliers[1]['email'], 'price' => 8.99, 'quantity' => 200, 'low_stock_threshold' => 50, 'location' => 'B1-C1'],
            ['name' => 'Stapler', 'supplier_name' => $suppliers[1]['name'], 'supplier_phone' => $suppliers[1]['phone'], 'supplier_email' => $suppliers[1]['email'], 'price' => 15.50, 'quantity' => 35, 'low_stock_threshold' => 10, 'location' => 'B1-C2'],
            ['name' => 'File Folders', 'supplier_name' => $suppliers[1]['name'], 'supplier_phone' => $suppliers[1]['phone'], 'supplier_email' => $suppliers[1]['email'], 'price' => 4.99, 'quantity' => 150, 'low_stock_threshold' => 30, 'location' => 'B1-C3'],
            ['name' => 'Desk Organizer', 'supplier_name' => $suppliers[1]['name'], 'supplier_phone' => $suppliers[1]['phone'], 'supplier_email' => $suppliers[1]['email'], 'price' => 24.99, 'quantity' => 20, 'low_stock_threshold' => 5, 'location' => 'B2-C1'],
            ['name' => 'Paper Clips', 'supplier_name' => $suppliers[1]['name'], 'supplier_phone' => $suppliers[1]['phone'], 'supplier_email' => $suppliers[1]['email'], 'price' => 2.99, 'quantity' => 300, 'low_stock_threshold' => 100, 'location' => 'B2-C2'],
            
            // Electronics Plus
            ['name' => 'Laptop Stand', 'supplier_name' => $suppliers[2]['name'], 'supplier_phone' => $suppliers[2]['phone'], 'supplier_email' => $suppliers[2]['email'], 'price' => 39.99, 'quantity' => 18, 'low_stock_threshold' => 5, 'location' => 'C1-D1'],
            ['name' => 'USB Hub', 'supplier_name' => $suppliers[2]['name'], 'supplier_phone' => $suppliers[2]['phone'], 'supplier_email' => $suppliers[2]['email'], 'price' => 19.99, 'quantity' => 42, 'low_stock_threshold' => 10, 'location' => 'C1-D2'],
            ['name' => 'Headphones', 'supplier_name' => $suppliers[2]['name'], 'supplier_phone' => $suppliers[2]['phone'], 'supplier_email' => $suppliers[2]['email'], 'price' => 89.99, 'quantity' => 12, 'low_stock_threshold' => 3, 'location' => 'C1-D3'],
            ['name' => 'Tablet Stand', 'supplier_name' => $suppliers[2]['name'], 'supplier_phone' => $suppliers[2]['phone'], 'supplier_email' => $suppliers[2]['email'], 'price' => 24.99, 'quantity' => 28, 'low_stock_threshold' => 8, 'location' => 'C2-D1'],
            ['name' => 'Power Bank', 'supplier_name' => $suppliers[2]['name'], 'supplier_phone' => $suppliers[2]['phone'], 'supplier_email' => $suppliers[2]['email'], 'price' => 34.99, 'quantity' => 22, 'low_stock_threshold' => 5, 'location' => 'C2-D2'],
            
            // Furniture World
            ['name' => 'Office Chair', 'supplier_name' => $suppliers[3]['name'], 'supplier_phone' => $suppliers[3]['phone'], 'supplier_email' => $suppliers[3]['email'], 'price' => 249.99, 'quantity' => 10, 'low_stock_threshold' => 2, 'location' => 'D1-E1'],
            ['name' => 'Desk Lamp', 'supplier_name' => $suppliers[3]['name'], 'supplier_phone' => $suppliers[3]['phone'], 'supplier_email' => $suppliers[3]['email'], 'price' => 45.99, 'quantity' => 15, 'low_stock_threshold' => 5, 'location' => 'D1-E2'],
            ['name' => 'Monitor Stand', 'supplier_name' => $suppliers[3]['name'], 'supplier_phone' => $suppliers[3]['phone'], 'supplier_email' => $suppliers[3]['email'], 'price' => 59.99, 'quantity' => 8, 'low_stock_threshold' => 3, 'location' => 'D2-E1'],
            
            // Stationery Hub
            ['name' => 'Notebook Set', 'supplier_name' => $suppliers[4]['name'], 'supplier_phone' => $suppliers[4]['phone'], 'supplier_email' => $suppliers[4]['email'], 'price' => 12.99, 'quantity' => 60, 'low_stock_threshold' => 15, 'location' => 'E1-F1'],
            ['name' => 'Pen Set', 'supplier_name' => $suppliers[4]['name'], 'supplier_phone' => $suppliers[4]['phone'], 'supplier_email' => $suppliers[4]['email'], 'price' => 6.99, 'quantity' => 85, 'low_stock_threshold' => 20, 'location' => 'E1-F2'],
            ['name' => 'Highlighters', 'supplier_name' => $suppliers[4]['name'], 'supplier_phone' => $suppliers[4]['phone'], 'supplier_email' => $suppliers[4]['email'], 'price' => 4.50, 'quantity' => 95, 'low_stock_threshold' => 25, 'location' => 'E2-F1'],
            ['name' => 'Sticky Notes', 'supplier_name' => $suppliers[4]['name'], 'supplier_phone' => $suppliers[4]['phone'], 'supplier_email' => $suppliers[4]['email'], 'price' => 3.99, 'quantity' => 110, 'low_stock_threshold' => 30, 'location' => 'E2-F2'],
        ];

        $createdItems = [];
        foreach ($items as $itemData) {
            $item = Item::firstOrCreate(
                ['name' => $itemData['name']],
                $itemData
            );
            $createdItems[] = $item;
        }

        // Create clients
        $clients = [
            ['name' => 'ABC Corporation', 'email' => 'contact@abccorp.com', 'phone' => '+1-555-1001', 'address' => '123 Business St, New York, NY 10001'],
            ['name' => 'XYZ Industries', 'email' => 'info@xyzind.com', 'phone' => '+1-555-1002', 'address' => '456 Commerce Ave, Los Angeles, CA 90001'],
            ['name' => 'Tech Solutions Inc', 'email' => 'sales@techsol.com', 'phone' => '+1-555-1003', 'address' => '789 Innovation Blvd, San Francisco, CA 94102'],
            ['name' => 'Global Enterprises', 'email' => 'orders@globalent.com', 'phone' => '+1-555-1004', 'address' => '321 Corporate Dr, Chicago, IL 60601'],
            ['name' => 'Startup Hub', 'email' => 'hello@startuphub.com', 'phone' => '+1-555-1005', 'address' => '654 Startup Way, Austin, TX 78701'],
            ['name' => 'Digital Agency', 'email' => 'contact@digitalagency.com', 'phone' => '+1-555-1006', 'address' => '987 Web St, Seattle, WA 98101'],
            ['name' => 'Retail Chain', 'email' => 'procurement@retailchain.com', 'phone' => '+1-555-1007', 'address' => '147 Market Pl, Miami, FL 33101'],
            ['name' => 'Consulting Group', 'email' => 'info@consultinggroup.com', 'phone' => '+1-555-1008', 'address' => '258 Advisor Ln, Boston, MA 02101'],
        ];

        $createdClients = [];
        foreach ($clients as $clientData) {
            $client = Client::firstOrCreate(
                ['email' => $clientData['email']],
                $clientData
            );
            $createdClients[] = $client;
        }

        // Create checkout logs (orders) - spread over the last 6 months
        $now = now();
        $receiptCounter = 1;

        // Generate orders for the last 6 months
        for ($monthOffset = 5; $monthOffset >= 0; $monthOffset--) {
            $monthStart = $now->copy()->subMonths($monthOffset)->startOfMonth();
            $monthEnd = $now->copy()->subMonths($monthOffset)->endOfMonth();
            
            // Create 8-15 orders per month
            $ordersPerMonth = rand(8, 15);
            
            for ($order = 0; $order < $ordersPerMonth; $order++) {
                $orderDate = $monthStart->copy()->addDays(rand(0, $monthStart->diffInDays($monthEnd)));
                $orderDate->setTime(rand(9, 17), rand(0, 59)); // Business hours
                
                $user = $users[array_rand($users)];
                $client = $createdClients[array_rand($createdClients)];
                $receiptRef = 'REC-' . str_pad($receiptCounter++, 6, '0', STR_PAD_LEFT);
                
                // Each order has 1-5 items
                $itemsInOrder = array_rand($createdItems, rand(1, min(5, count($createdItems))));
                if (!is_array($itemsInOrder)) {
                    $itemsInOrder = [$itemsInOrder];
                }
                
                foreach ($itemsInOrder as $itemIndex) {
                    $item = $createdItems[$itemIndex];
                    $quantity = rand(1, min(5, $item->quantity));
                    $priceEach = $item->price;
                    $totalPrice = $priceEach * $quantity;
                    
                    CheckoutLog::create([
                        'user_id' => $user->id,
                        'client_id' => $client->id,
                        'receipt_ref' => $receiptRef,
                        'item_id' => $item->id,
                        'quantity' => $quantity,
                        'price_each' => $priceEach,
                        'total_price' => $totalPrice,
                        'created_at' => $orderDate,
                    ]);
                }
            }
        }

        // Create some recent orders (last week)
        for ($day = 0; $day < 7; $day++) {
            $orderDate = $now->copy()->subDays($day);
            $orderDate->setTime(rand(9, 17), rand(0, 59));
            
            // 2-4 orders per day
            $ordersToday = rand(2, 4);
            
            for ($order = 0; $order < $ordersToday; $order++) {
                $user = $users[array_rand($users)];
                $client = $createdClients[array_rand($createdClients)];
                $receiptRef = 'REC-' . str_pad($receiptCounter++, 6, '0', STR_PAD_LEFT);
                
                $itemsInOrder = array_rand($createdItems, rand(1, min(4, count($createdItems))));
                if (!is_array($itemsInOrder)) {
                    $itemsInOrder = [$itemsInOrder];
                }
                
                foreach ($itemsInOrder as $itemIndex) {
                    $item = $createdItems[$itemIndex];
                    $quantity = rand(1, min(3, $item->quantity));
                    $priceEach = $item->price;
                    $totalPrice = $priceEach * $quantity;
                    
                    CheckoutLog::create([
                        'user_id' => $user->id,
                        'client_id' => $client->id,
                        'receipt_ref' => $receiptRef,
                        'item_id' => $item->id,
                        'quantity' => $quantity,
                        'price_each' => $priceEach,
                        'total_price' => $totalPrice,
                        'created_at' => $orderDate->copy()->addMinutes(rand(0, 480)), // Spread throughout the day
                    ]);
                }
            }
        }

        $this->command->info('Database seeded successfully!');
        $this->command->info('Created:');
        $this->command->info('  - ' . count($users) . ' users');
        $this->command->info('  - ' . count($createdItems) . ' items');
        $this->command->info('  - ' . count($createdClients) . ' clients');
        $this->command->info('  - ' . CheckoutLog::count() . ' checkout log entries');
        $this->command->info('');
        $this->command->info('Test login credentials:');
        $this->command->info('  Email: test@example.com');
        $this->command->info('  Password: password');
    }
}
