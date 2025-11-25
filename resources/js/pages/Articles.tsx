import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "flowbite-react";
import { useTranslation } from "react-i18next";
import { Head } from "@inertiajs/react";

interface Article {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    category: string;
    image: string;
    published_at: string;
}

interface ArticlesProps {
    articles: Article[];
}

const Articles: React.FC<ArticlesProps> = ({ articles }) => {
    const { t, i18n } = useTranslation();
    const [theme, setTheme] = useState<"light" | "dark">(() => {
        if (typeof window !== "undefined") {
            return localStorage.getItem("theme") as "light" | "dark" || "light";
        }
        return "light";
    });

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

    return (
        <div className={`min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300`}>
            <Head title="Artikel & Berita - Semakmur" />

            <Navbar theme={theme} toggleTheme={toggleTheme} />

            <main className="pt-20 pb-24">
                {/* Hero Section */}
                <section className="relative py-20 bg-blue-600 overflow-hidden">
                    <div className="absolute inset-0 bg-[url('/images/semakmur/pattern-white.png')] opacity-10"></div>
                    <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-bold text-white mb-6"
                        >
                            Wawasan & Berita Ekspor
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl text-blue-100 max-w-2xl mx-auto"
                        >
                            Dapatkan informasi terbaru seputar tren pasar global, regulasi ekspor, dan kisah sukses UMKM Indonesia.
                        </motion.p>
                    </div>
                </section>

                {/* Articles Grid */}
                <section className="py-16">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {articles.map((article, index) => (
                                <motion.article
                                    key={article.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group"
                                >
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={article.image}
                                            alt={article.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                                            {article.category}
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                                            {new Date(article.published_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                            {article.title}
                                        </h3>
                                        <p className="text-slate-600 dark:text-slate-300 mb-4 line-clamp-3">
                                            {article.excerpt}
                                        </p>
                                        <a href={`/artikel/${article.slug}`} className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold hover:gap-2 transition-all">
                                            Baca Selengkapnya
                                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                        </a>
                                    </div>
                                </motion.article>
                            ))}
                        </div>

                        {articles.length === 0 && (
                            <div className="text-center py-20">
                                <p className="text-slate-500 dark:text-slate-400 text-lg">Belum ada artikel yang tersedia saat ini.</p>
                            </div>
                        )}

                        {articles.length > 0 && (
                            <div className="mt-16 text-center">
                                <Button size="xl" outline className="rounded-full px-8">
                                    Muat Lebih Banyak
                                </Button>
                            </div>
                        )}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Articles;
