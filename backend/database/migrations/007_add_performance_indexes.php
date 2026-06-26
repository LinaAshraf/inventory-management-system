<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('checkout_logs', function (Blueprint $table) {
            // Add index on item_id for faster joins in reports
            if (!$this->indexExists('checkout_logs', 'checkout_logs_item_id_index')) {
                $table->index('item_id');
            }
            
            // Add index on created_at for faster date-based queries
            if (!$this->indexExists('checkout_logs', 'checkout_logs_created_at_index')) {
                $table->index('created_at');
            }
        });

        Schema::table('items', function (Blueprint $table) {
            // Add index on supplier_name for faster category grouping
            if (!$this->indexExists('items', 'items_supplier_name_index')) {
                $table->index('supplier_name');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('checkout_logs', function (Blueprint $table) {
            $table->dropIndex(['item_id']);
            $table->dropIndex(['created_at']);
        });

        Schema::table('items', function (Blueprint $table) {
            $table->dropIndex(['supplier_name']);
        });
    }

    /**
     * Check if an index exists
     */
    private function indexExists(string $table, string $indexName): bool
    {
        $connection = Schema::getConnection();
        $databaseName = $connection->getDatabaseName();
        
        $result = $connection->select(
            "SELECT COUNT(*) as count 
             FROM information_schema.statistics 
             WHERE table_schema = ? 
             AND table_name = ? 
             AND index_name = ?",
            [$databaseName, $table, $indexName]
        );
        
        return $result[0]->count > 0;
    }
};

