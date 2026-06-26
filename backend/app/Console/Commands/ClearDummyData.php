<?php

namespace App\Console\Commands;

use App\Models\CheckoutLog;
use App\Models\Client;
use App\Models\Item;
use App\Models\User;
use Illuminate\Console\Command;

class ClearDummyData extends Command
{
    protected $signature = 'db:clear-dummy-data {--force : Force deletion without confirmation}';
    protected $description = 'Clear all dummy/seeded data from the database (keeps users)';

    public function handle()
    {
        if (!$this->option('force')) {
            if (!$this->confirm('This will delete all checkout logs, items, and clients. Users will be kept. Continue?')) {
                $this->info('Operation cancelled.');
                return 0;
            }
        }

        $this->info('Clearing dummy data...');

        $checkoutLogsCount = CheckoutLog::count();
        $itemsCount = Item::count();
        $clientsCount = Client::count();
        $usersCount = User::count();

        $this->info('Deleting checkout logs...');
        CheckoutLog::query()->delete();
        $this->info("Deleted {$checkoutLogsCount} checkout log entries.");

        $this->info('Deleting items...');
        Item::query()->delete();
        $this->info("Deleted {$itemsCount} items.");

        $this->info('Deleting clients...');
        Client::query()->delete();
        $this->info("Deleted {$clientsCount} clients.");

        $this->info("Users kept: {$usersCount}");

        $this->newLine();
        $this->info('✅ Dummy data cleared successfully!');
        $this->info('Users have been preserved.');

        return 0;
    }
}
