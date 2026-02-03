<?php

use App\Http\Controllers\Products\DashboardController;
use App\Http\Controllers\Products\DashboardControllerV2;
use App\Http\Controllers\Products\ProductController;
use App\Http\Controllers\Products\SettingsController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    // Route::get('/products', [ProductController::class, 'index'])
    //     ->name('products');

    // Route::get('/settings', [SettingsController::class, 'index'])
    //     ->name('settings');

    Route::resource('products', ProductController::class);
    Route::resource('settings', SettingsController::class);
});


Route::middleware('auth')->group(function () {
    //User Authentication
    Route::controller(ProfileController::class)->group(function () {
        Route::get('/profile',  'edit')->name('profile.edit');
        Route::patch('/profile',  'update')->name('profile.update');
        Route::delete('/profile', 'destroy')->name('profile.destroy');
    });
});

require __DIR__ . '/auth.php';
