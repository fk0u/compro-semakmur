<?php

namespace App\Http\Controllers;

use App\Services\ArticleService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ArticleController extends Controller
{
    protected $articleService;

    public function __construct(ArticleService $articleService)
    {
        $this->articleService = $articleService;
    }

    /**
     * Display a listing of articles
     */
    public function index(Request $request): Response
    {
        // Get filters from request
        $filters = [
            'source' => $request->get('source', 'all'),
            'category' => $request->get('category'),
            'search' => $request->get('search'),
            'date_from' => $request->get('date_from'),
            'date_to' => $request->get('date_to'),
        ];

        // Get sort parameter
        $sortBy = $request->get('sort', 'newest');

        // Get all articles
        $articles = $this->articleService->getAllArticles($filters);

        // Apply sorting
        $articles = $this->articleService->sortArticles($articles, $sortBy);

        // Pagination
        $perPage = 12;
        $currentPage = $request->get('page', 1);
        $total = count($articles);
        $articles = array_slice($articles, ($currentPage - 1) * $perPage, $perPage);

        // Get categories for filter
        $categories = $this->articleService->getCategories();

        return Inertia::render('Articles', [
            'articles' => array_values($articles),
            'categories' => $categories,
            'filters' => $filters,
            'sortBy' => $sortBy,
            'pagination' => [
                'current_page' => (int) $currentPage,
                'per_page' => $perPage,
                'total' => $total,
                'last_page' => ceil($total / $perPage),
                'from' => ($currentPage - 1) * $perPage + 1,
                'to' => min($currentPage * $perPage, $total),
            ],
        ]);
    }

    /**
     * Display the specified article
     */
    public function show(string $slug): Response
    {
        $article = $this->articleService->getArticleBySlug($slug);

        if (!$article) {
            abort(404, 'Article not found');
        }

        // Get related articles
        $relatedArticles = $this->articleService->getRelatedArticles($article, 3);

        return Inertia::render('ArticleDetail', [
            'article' => $article,
            'relatedArticles' => $relatedArticles,
        ]);
    }

    /**
     * Search articles (AJAX endpoint)
     */
    public function search(Request $request)
    {
        $query = $request->get('q', '');

        if (empty($query)) {
            return response()->json([]);
        }

        $articles = $this->articleService->getAllArticles(['search' => $query]);
        $articles = array_slice($articles, 0, 5); // Limit to 5 results

        return response()->json($articles);
    }
}
