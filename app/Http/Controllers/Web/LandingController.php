<?php

namespace App\Http\Controllers\Web;

use Inertia\Inertia;
use App\Http\Controllers\Controller;

class LandingController extends Controller
{
    public function __invoke()
    {
        // Kalau mau kirim data ke React, taruh di array kedua
        return Inertia::render('Landing', [
            // 'stats' => [...],
        ]);
    }
}
