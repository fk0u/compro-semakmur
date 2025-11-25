<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;



Route::get('/', App\Http\Controllers\Web\LandingController::class)->name('landing');
Route::get('/tentang-kami', fn () => Inertia::render('About'))->name('about');
Route::get('/artikel', fn () => Inertia::render('Articles'))->name('articles');
Route::get('/layanan', fn () => Inertia::render('Services'))->name('services');
Route::get('/faq', fn () => Inertia::render('Faq'))->name('faq');
Route::get('/kontak', fn () => Inertia::render('Contact'))->name('contact');



Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
