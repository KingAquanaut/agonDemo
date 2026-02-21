<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SpaAuthController;
use App\Http\Controllers\GameController;

// Here we define the API routes for our application.
// The /auth routes handle user authentication (login, logout, register, and fetching the current user),
// while the /games routes allow authenticated users to list and create games.
Route::prefix('auth')->group(function () {
    Route::post('/login', [SpaAuthController::class, 'login']);
    Route::post('/logout', [SpaAuthController::class, 'logout']);
    Route::post('/register', [SpaAuthController::class, 'register']);
    Route::get('/me', [SpaAuthController::class, 'me'])->middleware('auth:sanctum');
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/games', [GameController::class, 'index']);
    Route::post('/games', [GameController::class, 'store']);
});
