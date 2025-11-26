<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Article;
use Inertia\Inertia;

class ArticleController extends Controller
{
    public function __invoke()
    {
        $articles = Article::latest('published_at')->get();

        return Inertia::render('Articles', [
            'articles' => $articles,
        ]);
    }
}
