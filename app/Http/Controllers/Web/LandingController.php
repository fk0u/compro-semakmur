<?php

namespace App\Http\Controllers\Web;

use Inertia\Inertia;
use App\Http\Controllers\Controller;

use App\Services\ArticleService;

class LandingController extends Controller
{
    protected $articleService;

    public function __construct(ArticleService $articleService)
    {
        $this->articleService = $articleService;
    }

    public function __invoke()
    {
        // Fetch 3 latest articles using the service (which handles normalization and caching)
        $articles = $this->articleService->getAllArticles();
        $articles = array_slice($articles, 0, 3);

        return Inertia::render('Landing', [
            'articles' => $articles,
        ]);
    }
}
