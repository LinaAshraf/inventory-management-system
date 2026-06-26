<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // This project uses `users.password_hash` (per ERD). Breeze scaffolding
        // creates `users.password`, so we rename it in-place to keep existing
        // data and avoid duplicating password columns.
        if (Schema::hasColumn('users', 'password') && ! Schema::hasColumn('users', 'password_hash')) {
            DB::statement('ALTER TABLE `users` CHANGE `password` `password_hash` VARCHAR(255) NOT NULL');
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasColumn('users', 'password_hash') && ! Schema::hasColumn('users', 'password')) {
            DB::statement('ALTER TABLE `users` CHANGE `password_hash` `password` VARCHAR(255) NOT NULL');
        }
    }
};


