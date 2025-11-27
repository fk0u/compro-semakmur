import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "@inertiajs/react";
import { Calendar, Clock, Tag, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

interface ArticleCardProps {
    article: {
        id: string | number;
        slug: string;
        title: string;
        excerpt: string;
        image: string;
        date: string;
        category: string;
        source: "semakmur" | "dppgpei";
        reading_time: number;
        author?: string;
    };
    index?: number;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, index = 0 }) => {
    const { t } = useTranslation();
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        // Initial check
        const checkDarkMode = () => {
            setIsDarkMode(document.documentElement.classList.contains('dark'));
        };

        checkDarkMode();

        // Watch for theme changes
        const observer = new MutationObserver(checkDarkMode);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class']
        });

        return () => observer.disconnect();
    }, []);

    const formatDate = (dateString: string) => {
        try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) {
                return dateString;
            }
            return new Intl.DateTimeFormat("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
            }).format(date);
        } catch (e) {
            return dateString;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group h-full"
        >
            <Link href={`/articles/${article.slug}`} className="block h-full">
                <div className="relative h-full bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-700/50 shadow-lg shadow-slate-200/50 dark:shadow-none hover:shadow-xl hover:shadow-blue-500/10 dark:hover:shadow-blue-900/20 transition-all duration-500 flex flex-col">
                    {/* Image Container */}
                    <div className="relative aspect-[16/10] overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                        <img
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                            loading="lazy"
                            onError={(e) => {
                                (e.target as HTMLImageElement).src = "/images/placeholder.jpg";
                            }}
                        />

                        {/* Floating Badge */}
                        <div className="absolute top-4 left-4 z-20">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-xs font-semibold text-blue-700 dark:text-blue-400 shadow-sm">
                                <Tag className="w-3 h-3" />
                                {article.category}
                            </span>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow">
                        {/* Meta Info */}
                        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-4">
                            <div className="flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>{formatDate(article.date)}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{article.reading_time} {t("articles.card.min_read")}</span>
                            </div>
                        </div>

                        {/* Title with dynamic color */}
                        <h3
                            className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300"
                            style={{ color: isDarkMode ? '#ffffff' : '#000000' }}
                        >
                            {article.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed line-clamp-3 mb-6 flex-grow">
                            {article.excerpt}
                        </p>

                        {/* Footer Action */}
                        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700/50 mt-auto">
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 text-xs font-bold">
                                    {article.author ? article.author.charAt(0).toUpperCase() : 'S'}
                                </div>
                                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                                    {article.author || 'Semakmur'}
                                </span>
                            </div>

                            <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform duration-300">
                                {t("articles.card.read_more")}
                                <ExternalLink className="w-4 h-4" />
                            </span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default ArticleCard;
