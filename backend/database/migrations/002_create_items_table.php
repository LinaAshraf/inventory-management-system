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
        Schema::create('items', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);

            $table->string('supplier_name', 150)->nullable();
            $table->string('supplier_phone', 50)->nullable();
            $table->string('supplier_email', 150)->nullable();

            $table->string('image_path', 255)->nullable();

            $table->decimal('price', 10, 2)->default(0);
            $table->unsignedInteger('quantity')->default(0);
            $table->unsignedInteger('low_stock_threshold')->default(0);
            $table->dateTime('last_low_stock_alert_at')->nullable();

            $table->string('location', 255)->nullable();
            $table->timestamps();

            $table->index('name');
            $table->index('quantity');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('items');
    }
};
