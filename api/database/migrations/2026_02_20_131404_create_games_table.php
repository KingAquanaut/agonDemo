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
        Schema::create('games', function (Blueprint $table) {
    $table->id();
    $table->foreignId('creator_user_id')->constrained('users')->cascadeOnDelete();
    $table->string('sport', 50);
    $table->string('title', 120);
    $table->string('location', 255);
    $table->timestamp('starts_at');
    $table->unsignedInteger('max_players');
    $table->string('status', 20)->default('active'); // active|cancelled
    $table->timestamp('cancelled_at')->nullable();
    $table->timestamps();

    $table->index(['starts_at', 'status']);
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('games');
    }
};
