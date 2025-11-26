import React, { useState, useEffect } from "react";
import { Head, Link } from "@inertiajs/react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import { ArrowLeft, Calendar, Clock, User, Share2, Tag } from "lucide-react";
import { format } from "date-fns";
import { id as idLocale, enUS } from "date-fns/locale";

interface Article {
    id: string | number;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    image: string;
    date: string;
    author: string;
    category: string;
    source: "semakmur" | "dppgpei";
    reading_time: number;
}

interface ArticleDetailProps {
    article: Article;
    relatedArticles: Article[];
}

const ArticleDetail: React.FC<ArticleDetailProps> = ({ article, relatedArticles }) => {
    const { t, i18n } = useTranslation();
    const [theme, setTheme] = useState<"light" | "dark">(() => {
        if (typeof window !== "undefined") {
            return (localStorage.getItem("theme") as "light" | "dark") || "light";
        }
        return "light";
    });

    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollTop;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scroll = `${totalScroll / windowHeight}`;
            setScrollProgress(Number(scroll));
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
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

    const formatDate = (dateString: string) => {
        try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) {
                return dateString;
            }
            return format(date, "dd MMMM yyyy", {
                locale: i18n.language === "id" ? idLocale : enUS,
            });
        } catch (e) {
            return dateString;
        }
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: article.title,
                    text: article.excerpt,
                    url: window.location.href,
                });
            } catch (error) {
                console.log('Error sharing:', error);
            }
        } else {
            navigator.clipboard.writeText(window.location.href);
            // You might want to add a toast notification here
            alert(t("article.link_copied") || "Link copied to clipboard!");
        }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300 font-sans">
            <Head title={`${article.title} - Semakmur`} />

            {/* Reading Progress Bar */}
            <div className="fixed top-0 left-0 w-full h-1 z-50 bg-slate-200 dark:bg-slate-800">
                <div
                    className="h-full bg-blue-600 dark:bg-blue-400 transition-all duration-150 ease-out"
                    style={{ width: `${scrollProgress * 100}%` }}
                />
            </div>

            <Navbar theme={theme} toggleTheme={toggleTheme} />

            <main className="pt-20">
                {/* Hero Section */}
                <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
                    <div className="absolute inset-0 bg-slate-900/40 z-10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent z-10" />
                    <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = "/images/placeholder-article.jpg";
                        }}
                    />

                    <div className="absolute bottom-0 left-0 w-full z-20 pb-12 pt-32 bg-gradient-to-t from-slate-900 to-transparent">
                        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                            <Link
                                href="/articles"
                                className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors group backdrop-blur-sm bg-white/10 px-4 py-2 rounded-full text-sm font-medium"
                            >
                                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                                {t("articles.back_to_articles") || "Back to Articles"}
                            </Link>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <div className="flex flex-wrap items-center gap-3 mb-4">
                                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                                        {article.category}
                                    </span>
                                    <span className="flex items-center gap-1.5 text-xs font-medium text-white/80 bg-black/20 backdrop-blur-md px-3 py-1 rounded-full">
                                        <Clock className="w-3.5 h-3.5" />
                                        {article.reading_time} {t("articles.card.min_read")}
                                    </span>
                                </div>

                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight text-shadow-lg">
                                    {article.title}
                                </h1>

                                <div className="flex flex-wrap items-center gap-6 text-sm text-white/90">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xs ring-2 ring-white/20">
                                            {article.author ? article.author.charAt(0).toUpperCase() : 'S'}
                                        </div>
                                        <span className="font-medium">{article.author || article.source}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-blue-400" />
                                        <span>{formatDate(article.date)}</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>

                <article className="container mx-auto px-4 md:px-6 max-w-3xl -mt-8 relative z-30">
                    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 md:p-12 mb-12 border border-slate-100 dark:border-slate-700/50">
                        {/* Share Button */}
                        <div className="flex justify-end mb-8">
                            <button
                                onClick={handleShare}
                                className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-sm font-medium group"
                            >
                                <Share2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                <span>Share Article</span>
                            </button>
                        </div>

                        {/* Content */}
                        <div
                            className="prose prose-lg dark:prose-invert max-w-none 
                            prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white
                            prose-p:text-gray-700 dark:prose-p:text-slate-300 prose-p:leading-relaxed
                            prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
                            prose-img:rounded-2xl prose-img:shadow-lg
                            prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-gray-50 dark:prose-blockquote:bg-slate-800/50 prose-blockquote:px-6 prose-blockquote:py-2 prose-blockquote:rounded-r-lg prose-blockquote:not-italic prose-blockquote:text-gray-700 dark:prose-blockquote:text-slate-300
                            prose-strong:text-gray-900 dark:prose-strong:text-white
                            prose-li:text-gray-700 dark:prose-li:text-slate-300
                            "
                            dangerouslySetInnerHTML={{ __html: article.content }}
                        />
                    </div>
                </article>

                {/* Related Articles */}
                {relatedArticles.length > 0 && (
                    <section className="bg-slate-50 dark:bg-slate-900/50 py-20 border-t border-slate-200 dark:border-slate-800">
                        <div className="container mx-auto px-4 md:px-6">
                            <div className="flex items-center justify-between mb-12 max-w-6xl mx-auto">
                                <div>
                                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                        {t("articles.related_articles") || "Related Articles"}
                                    </h2>
                                    <p className="text-slate-500 dark:text-slate-400">
                                        More stories you might find interesting
                                    </p>
                                </div>
                                <Link
                                    href="/articles"
                                    className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-700 transition-all font-medium shadow-sm hover:shadow-md"
                                >
                                    {t("articles.view_all") || "View All"}
                                    <ArrowLeft className="w-4 h-4 rotate-180" />
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                                {relatedArticles.map((related, index) => (
                                    <ArticleCard key={related.id} article={related} index={index} />
                                ))}
                            </div>

                            <div className="mt-12 text-center md:hidden">
                                <Link
                                    href="/articles"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium shadow-sm"
                                >
                                    {t("articles.view_all") || "View All"}
                                    <ArrowLeft className="w-4 h-4 rotate-180" />
                                </Link>
                            </div>
                        </div>
                    </section>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default ArticleDetail;
