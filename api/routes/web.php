<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SpaAuthController;

// SPA auth routes need "web" middleware for sessions and CSRF protection.
Route::post('/auth/register', [SpaAuthController::class, 'register']);
Route::post('/auth/login',    [SpaAuthController::class, 'login'])->middleware('throttle:login');
Route::post('/auth/logout',   [SpaAuthController::class, 'logout']);
Route::get('/auth/me',        [SpaAuthController::class, 'me']);

// Here is where you can register web routes for your application.
// These routes are loaded by the RouteServiceProvider within a group which contains the "web" middleware group.
Route::get('/', function () {
    return view('welcome');
});

Route::get('/login', function () {
    return 'Login page placeholder';
})->name('login');
