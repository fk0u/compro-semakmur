<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;



Route::get('/', App\Http\Controllers\Web\LandingController::class)->name('landing');
Route::get('/tentang-kami', fn () => Inertia::render('About'))->name('about');

// Articles routes
Route::get('/articles', [App\Http\Controllers\ArticleController::class, 'index'])->name('articles.index');
Route::get('/articles/{slug}', [App\Http\Controllers\ArticleController::class, 'show'])->name('articles.show');
Route::get('/api/articles/search', [App\Http\Controllers\ArticleController::class, 'search'])->name('articles.search');

Route::get('/layanan', fn () => Inertia::render('Services'))->name('services');
Route::get('/faq', fn () => Inertia::render('Faq'))->name('faq');
Route::get('/syarat-ketentuan', fn () => Inertia::render('Terms'))->name('terms');
Route::get('/kebijakan-privasi', fn () => Inertia::render('Privacy'))->name('privacy');
Route::post('/contact', [App\Http\Controllers\Web\ContactController::class, 'store'])->name('contact.store');



Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
