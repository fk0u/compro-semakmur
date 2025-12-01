import React, { useState, useEffect } from "react";
import { Head, router } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import ArticleCardSkeleton from "@/components/ArticleCardSkeleton";
import SectionBadge from "@/components/SectionBadge";
import "../i18n";

interface Article {
    id: string | number;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    image: string;
    date: string;
    author?: string;
    category: string;
    source: "semakmur";
    reading_time: number;
}

interface Pagination {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
    from: number;
    to: number;
}

interface Filters {
    // source: string; // Removed as we only have one source
    category?: string;
    search?: string;
    date_from?: string;
    date_to?: string;
}

interface ArticlesProps {
    articles: Article[];
    categories: string[];
    filters: Filters;
    sortBy: string;
    pagination: Pagination;
}

const Articles: React.FC<ArticlesProps> = ({
    articles = [],
    categories = [],
    filters,
    sortBy,
    pagination,
}) => {
    const { t } = useTranslation();
    const [theme, setTheme] = useState<"light" | "dark">(() => {
        if (typeof window !== "undefined") {
            return (localStorage.getItem("theme") as "light" | "dark") || "light";
        }
        return "light";
    });

    const [searchQuery, setSearchQuery] = useState(filters.search || "");
    const [selectedCategory, setSelectedCategory] = useState(filters.category || "all");
    // const [selectedSource, setSelectedSource] = useState(filters.source || "all");
    const [selectedSort, setSelectedSort] = useState(sortBy || "newest");
    const [isLoading, setIsLoading] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    // Debounced search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchQuery !== filters.search) {
                applyFilters({ search: searchQuery });
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [searchQuery]);

    // Smooth scrolling for anchor links
    useEffect(() => {
        const handleAnchorClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const anchor = target.closest('a');

            if (anchor) {
                const href = anchor.getAttribute('href');
                // Check if it's a hash link or a link to the current page with a hash
                if (href && (href.startsWith('#') || (href.startsWith('/') && href.includes('#')))) {
                    // If it's a link to another page, let default behavior happen
                    if (href.startsWith('/') && !href.startsWith('/#') && window.location.pathname !== '/') {
                        return;
                    }

                    const hashIndex = href.indexOf('#');
                    const id = href.substring(hashIndex + 1);
                    const element = document.getElementById(id);

                    if (element) {
                        e.preventDefault();
                        const offset = 80; // Navbar height
                        const bodyRect = document.body.getBoundingClientRect().top;
                        const elementRect = element.getBoundingClientRect().top;
                        const elementPosition = elementRect - bodyRect;
                        const offsetPosition = elementPosition - offset;

                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });

                        // Update URL hash without jumping
                        window.history.pushState(null, '', `#${id}`);
                    }
                }
            }
        };

        document.addEventListener('click', handleAnchorClick);
        return () => document.removeEventListener('click', handleAnchorClick);
    }, []);

    const applyFilters = (newFilters: Partial<Filters> = {}) => {
        setIsLoading(true);
        router.get(
            "/articles",
            {
                // source: selectedSource,
                category: selectedCategory !== "all" ? selectedCategory : undefined,
                search: searchQuery,
                sort: selectedSort,
                ...newFilters,
            },
            {
                preserveState: true,
                preserveScroll: true,
                onFinish: () => setIsLoading(false),
            }
        );
    };

    const clearFilters = () => {
        setSearchQuery("");
        setSelectedCategory("all");
        // setSelectedSource("all");
        setSelectedSort("newest");
        setIsLoading(true);
        router.get("/articles", {}, {
            onFinish: () => setIsLoading(false),
        });
    };

    const goToPage = (page: number) => {
        setIsLoading(true);
        router.get(
            "/articles",
            {
                page,
                // source: selectedSource,
                category: selectedCategory !== "all" ? selectedCategory : undefined,
                search: searchQuery,
                sort: selectedSort,
            },
            {
                preserveState: true,
                onFinish: () => {
                    setIsLoading(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                },
            }
        );
    };

    const hasActiveFilters = selectedCategory !== "all" || searchQuery;

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300 font-sans">
            <Head title={t("articles.title") + " - Semakmur"} />

            <Navbar theme={theme} toggleTheme={toggleTheme} />

            <main className="pt-0">
                {/* Hero Section */}
                <section className="relative py-24 lg:py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#2383F4] via-[#2383F4] to-[#42D0A3] dark:from-slate-900 dark:via-blue-900 dark:to-slate-900" />
                    <div className="absolute inset-0 bg-[url('/images/pattern-grid.svg')] opacity-10" />

                    {/* Abstract Shapes */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
                        <div className="absolute top-1/2 right-0 w-64 h-64 bg-[#42D0A3]/20 rounded-full blur-3xl animate-pulse delay-1000" />
                    </div>

                    <div className="container mx-auto px-4 md:px-6 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-center max-w-4xl mx-auto space-y-8"
                        >
                            <SectionBadge className="bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
                                {t("articles.badge")}
                            </SectionBadge>

                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight">
                                {t("articles.title")}
                            </h1>

                            <p className="text-xl md:text-2xl text-blue-100/90 max-w-2xl mx-auto leading-relaxed">
                                {t("articles.subtitle")}
                            </p>

                            {/* Search Bar */}
                            <div className="max-w-2xl mx-auto pt-8">
                                <div className="relative group">
                                    <div className="absolute -inset-1 bg-gradient-to-r from-[#2383F4] to-[#42D0A3] rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
                                    <div className="relative">
                                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            placeholder={t("articles.search_placeholder")}
                                            className="w-full pl-14 pr-12 py-5 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-0 shadow-2xl text-lg placeholder-gray-500 focus:ring-4 focus:ring-blue-500/20 transition-all"
                                            style={{ color: theme === 'dark' ? '#ffffff' : '#000000' }}
                                        />
                                        {searchQuery && (
                                            <button
                                                onClick={() => setSearchQuery("")}
                                                className="absolute right-5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all"
                                            >
                                                <X className="w-5 h-5" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Content Section */}
                <section className="relative -mt-12 pb-24 z-20">
                    <div className="container mx-auto px-4 md:px-6">
                        {/* Filters Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700/50 p-6 mb-12 backdrop-blur-xl"
                        >
                            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
                                <div className="flex flex-wrap gap-4 w-full lg:w-auto">
                                    {/* Category Filter */}
                                    <div className="relative min-w-[200px] flex-1 lg:flex-none">
                                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <select
                                            value={selectedCategory}
                                            onChange={(e) => {
                                                setSelectedCategory(e.target.value);
                                                applyFilters({ category: e.target.value !== "all" ? e.target.value : undefined });
                                            }}
                                            className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-800"
                                            style={{ color: theme === 'dark' ? '#ffffff' : '#000000' }}
                                        >
                                            <option value="all">{t("articles.filters.all_categories")}</option>
                                            {categories.map((cat) => (
                                                <option key={cat} value={cat}>
                                                    {cat}
                                                </option>
                                            ))}
                                        </select>
                                    </div>



                                    {/* Sort */}
                                    <div className="relative min-w-[180px] flex-1 lg:flex-none">
                                        <select
                                            value={selectedSort}
                                            onChange={(e) => {
                                                setSelectedSort(e.target.value);
                                                applyFilters({ sort: e.target.value } as any);
                                            }}
                                            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-800"
                                            style={{ color: theme === 'dark' ? '#ffffff' : '#000000' }}
                                        >
                                            <option value="newest">{t("articles.sort.newest")}</option>
                                            <option value="oldest">{t("articles.sort.oldest")}</option>
                                            <option value="a-z">{t("articles.sort.a_z")}</option>
                                            <option value="z-a">{t("articles.sort.z_a")}</option>
                                        </select>
                                    </div>

                                    {hasActiveFilters && (
                                        <button
                                            onClick={clearFilters}
                                            className="px-4 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-all flex items-center gap-2 font-medium"
                                        >
                                            <X className="w-4 h-4" />
                                            {t("articles.filters.clear_all")}
                                        </button>
                                    )}
                                </div>

                                {/* Results Count */}
                                <div className="text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-100 dark:border-slate-800">
                                    {t("articles.pagination.showing", {
                                        from: pagination.from,
                                        to: pagination.to,
                                        total: pagination.total,
                                    })}
                                </div>
                            </div>
                        </motion.div>

                        {/* Articles Grid */}
                        <AnimatePresence mode="wait">
                            {isLoading ? (
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {[...Array(6)].map((_, i) => (
                                        <ArticleCardSkeleton key={i} />
                                    ))}
                                </div>
                            ) : articles.length > 0 ? (
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {articles.map((article, index) => (
                                        <ArticleCard
                                            key={article.id}
                                            article={article}
                                            index={index}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-32 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm"
                                >
                                    <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Search className="w-10 h-10 text-slate-300 dark:text-slate-600" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                                        {t("articles.empty.title")}
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                                        {t("articles.empty.description")}
                                    </p>
                                    <button
                                        onClick={clearFilters}
                                        className="mt-8 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors shadow-lg shadow-blue-500/30"
                                    >
                                        {t("articles.filters.clear_all")}
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Pagination */}
                        {!isLoading && articles.length > 0 && pagination.last_page > 1 && (
                            <div className="mt-16 flex items-center justify-center gap-3">
                                <button
                                    onClick={() => goToPage(pagination.current_page - 1)}
                                    disabled={pagination.current_page === 1}
                                    className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center shadow-sm hover:shadow-md"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>

                                <div className="flex gap-2">
                                    {[...Array(pagination.last_page)].map((_, i) => {
                                        const page = i + 1;
                                        if (
                                            page === 1 ||
                                            page === pagination.last_page ||
                                            (page >= pagination.current_page - 1 && page <= pagination.current_page + 1)
                                        ) {
                                            return (
                                                <button
                                                    key={page}
                                                    onClick={() => goToPage(page)}
                                                    className={`w-12 h-12 rounded-xl transition-all font-medium text-lg ${page === pagination.current_page
                                                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105"
                                                        : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700"
                                                        }`}
                                                >
                                                    {page}
                                                </button>
                                            );
                                        } else if (
                                            page === pagination.current_page - 2 ||
                                            page === pagination.current_page + 2
                                        ) {
                                            return <span key={page} className="flex items-center px-2 text-slate-400">...</span>;
                                        }
                                        return null;
                                    })}
                                </div>

                                <button
                                    onClick={() => goToPage(pagination.current_page + 1)}
                                    disabled={pagination.current_page === pagination.last_page}
                                    className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center shadow-sm hover:shadow-md"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        )}
                    </div>
                </section >
            </main >

            <Footer />
        </div >
    );
};

export default Articles;
