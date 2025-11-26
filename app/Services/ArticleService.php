<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class ArticleService
{
    private const SEMAKMUR_API_URL = 'https://semakmur.com/api/home';
    private const SEMAKMUR_API_KEY = 'n4PjXcTQrBf8D7hkjVZy9q2X1sAGL5wMN8eC0tRs';
    
    private const CACHE_TTL = 3600; // 1 hour

    /**
     * Fetch articles from SemakMur API
     */
    public function getAllArticles(array $filters = []): array
    {
        $cacheKey = 'articles_v4_all_' . md5(json_encode($filters));
        
        return Cache::remember($cacheKey, self::CACHE_TTL, function () use ($filters) {
            $allArticles = $this->fetchSemakMurArticles();
            
            // Apply filters
            $allArticles = $this->applyFilters($allArticles, $filters);
            
            // Sort by date (newest first)
            usort($allArticles, function ($a, $b) {
                return strtotime($b['date']) - strtotime($a['date']);
            });
            
            Log::info('Total articles found', ['count' => count($allArticles)]);
            
            return $allArticles;
        });
    }

    // ... (fetchSemakMurArticles and normalizeSemakMurArticle remain unchanged)



    /**
     * Fetch articles from SemakMur API
     */
    private function fetchSemakMurArticles(): array
    {
        try {
            $response = Http::withHeaders([
                'X-API-Key' => self::SEMAKMUR_API_KEY,
            ])->timeout(10)->get(self::SEMAKMUR_API_URL);

            if ($response->successful()) {
                $data = $response->json();
                Log::info('SemakMur API Response', ['count' => count($data['recent_blogs'] ?? [])]);
                $blogs = $data['recent_blogs'] ?? [];
                
                return array_map(function ($blog) {
                    return $this->normalizeSemakMurArticle($blog);
                }, $blogs);
            }
            
            Log::warning('SemakMur API failed', ['status' => $response->status(), 'body' => $response->body()]);
            return [];
            
        } catch (\Exception $e) {
            Log::error('SemakMur API error', ['message' => $e->getMessage()]);
            return [];
        }
    }

    /**
     * Normalize SemakMur article data
     */
    private function normalizeSemakMurArticle(array $blog): array
    {
        return [
            'id' => $blog['id'] ?? uniqid(),
            'slug' => $this->cleanString($blog['slug'] ?? ''),
            'title' => $this->cleanString($blog['title'] ?? 'Untitled'),
            'excerpt' => $this->cleanString($this->generateExcerpt($blog['description'] ?? '')),
            'content' => $this->cleanString($blog['description'] ?? ''),
            'image' => $this->normalizeImage($blog['image'] ?? null),
            'date' => $blog['created_at'] ?? now()->toDateString(),
            'author' => $this->cleanString(data_get($blog, 'user.name', 'Semakmur')),
            'category' => $this->cleanString(data_get($blog, 'category.name', 'Umum')),
            'source' => 'semakmur',
            'reading_time' => $this->calculateReadingTime($blog['description'] ?? ''),
        ];
    }

    /**
     * Clean string to ensure valid UTF-8
     */
    private function cleanString(?string $string): string
    {
        if (empty($string)) {
            return '';
        }
        
        // Ensure UTF-8 encoding and remove invalid characters
        // mb_convert_encoding with the same source and dest encoding will replace invalid chars
        return mb_convert_encoding($string, 'UTF-8', 'UTF-8');
    }

    /**
     * Generate excerpt from HTML content
     */
    private function generateExcerpt(string $html): string
    {
        $text = strip_tags($html);
        return substr($text, 0, 150) . (strlen($text) > 150 ? '...' : '');
    }

    /**
     * Normalize image URL
     */
    private function normalizeImage(?string $image): string
    {
        if (empty($image)) {
            return '/images/placeholder.jpg';
        }

        if (filter_var($image, FILTER_VALIDATE_URL)) {
            return $image;
        }

        // Remove leading slash if present
        $image = ltrim($image, '/');

        // If it starts with storage/, assume it's a storage path but user wants uploads
        // We'll strip storage/ and prepend uploads/ if that's what is needed, 
        // OR we can just trust the user's request to use semakmur.com/uploads/
        
        // Remove 'storage/' prefix if present to normalize
        if (str_starts_with($image, 'storage/')) {
            $image = substr($image, 8); // remove 'storage/'
        }
        
        // Remove 'uploads/' prefix if present to normalize (so we don't double it)
        if (str_starts_with($image, 'uploads/')) {
            $image = substr($image, 8); // remove 'uploads/'
        }

        // Construct the final URL as requested
        return 'https://www.semakmur.com/uploads/' . $image;
    }

    /**
     * Apply filters to articles
     */
    private function applyFilters(array $articles, array $filters): array
    {
        if (empty($filters)) {
            return $articles;
        }

        return array_filter($articles, function ($article) use ($filters) {
            // Filter by source
            if (isset($filters['source']) && $filters['source'] !== 'all') {
                if ($article['source'] !== $filters['source']) {
                    return false;
                }
            }

            // Filter by category
            if (isset($filters['category']) && !empty($filters['category'])) {
                if (strtolower($article['category']) !== strtolower($filters['category'])) {
                    return false;
                }
            }

            // Filter by search query
            if (isset($filters['search']) && !empty($filters['search'])) {
                $search = strtolower($filters['search']);
                $title = strtolower($article['title']);
                $excerpt = strtolower($article['excerpt']);
                
                if (strpos($title, $search) === false && strpos($excerpt, $search) === false) {
                    return false;
                }
            }

            // Filter by date range
            if (isset($filters['date_from'])) {
                if (strtotime($article['date']) < strtotime($filters['date_from'])) {
                    return false;
                }
            }

            if (isset($filters['date_to'])) {
                if (strtotime($article['date']) > strtotime($filters['date_to'])) {
                    return false;
                }
            }

            return true;
        });
    }

    /**
     * Sort articles
     */
    public function sortArticles(array $articles, string $sortBy = 'newest'): array
    {
        switch ($sortBy) {
            case 'oldest':
                usort($articles, fn($a, $b) => strtotime($a['date']) - strtotime($b['date']));
                break;
            case 'a-z':
                usort($articles, fn($a, $b) => strcmp($a['title'], $b['title']));
                break;
            case 'z-a':
                usort($articles, fn($a, $b) => strcmp($b['title'], $a['title']));
                break;
            case 'newest':
            default:
                usort($articles, fn($a, $b) => strtotime($b['date']) - strtotime($a['date']));
                break;
        }

        return $articles;
    }

    /**
     * Get article by slug
     */
    public function getArticleBySlug(string $slug, string $source = null): ?array
    {
        $allArticles = $this->getAllArticles();
        
        foreach ($allArticles as $article) {
            if ($article['slug'] === $slug) {
                if ($source === null || $article['source'] === $source) {
                    return $article;
                }
            }
        }

        return null;
    }

    /**
     * Get related articles
     */
    public function getRelatedArticles(array $article, int $limit = 3): array
    {
        $allArticles = $this->getAllArticles();
        
        // Filter out current article and same category
        $related = array_filter($allArticles, function ($a) use ($article) {
            return $a['id'] !== $article['id'] && 
                   $a['category'] === $article['category'];
        });

        // If not enough, add from same source
        if (count($related) < $limit) {
            $sameSource = array_filter($allArticles, function ($a) use ($article) {
                return $a['id'] !== $article['id'] && 
                       $a['source'] === $article['source'];
            });
            $related = array_merge($related, $sameSource);
        }

        // Remove duplicates and limit
        $related = array_unique($related, SORT_REGULAR);
        return array_slice($related, 0, $limit);
    }

    /**
     * Get all categories
     */
    public function getCategories(): array
    {
        $allArticles = $this->getAllArticles();
        $categories = array_unique(array_column($allArticles, 'category'));
        sort($categories);
        return $categories;
    }

    /**
     * Calculate reading time in minutes
     */
    private function calculateReadingTime(string $content): int
    {
        $wordCount = str_word_count(strip_tags($content));
        $minutes = ceil($wordCount / 200); // Average reading speed: 200 words/min
        return max(1, $minutes);
    }

    /**
     * Clear cache
     */
    public function clearCache(): void
    {
        Cache::forget('articles_all_' . md5(json_encode([])));
    }
}
