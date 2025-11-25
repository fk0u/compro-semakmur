import React, { useState, useEffect } from "react";
import { Head } from "@inertiajs/react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Card, Button } from "flowbite-react";

const Articles: React.FC = () => {
    const [theme, setTheme] = useState<"light" | "dark">(() => {
        if (typeof window === "undefined") return "light";
        const saved = localStorage.getItem("theme") as "light" | "dark" | null;
        return saved === "dark" ? "dark" : "light";
    });

    useEffect(() => {
        if (typeof document === "undefined") return;
        const root = document.documentElement;
        if (theme === "dark") {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = (): void => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    const articles = [
        {
            id: 1,
            title: "Strategi Ekspor untuk UKM di Tahun 2025",
            excerpt: "Panduan lengkap bagi UKM Indonesia untuk menembus pasar global dengan memanfaatkan teknologi digital.",
            category: "Bisnis",
            date: "24 Nov 2025",
            image: "/images/semakmur/content_image/gambar-1.jpg",
        },
        {
            id: 2,
            title: "Mengenal Regulasi Ekspor ke Uni Eropa",
            excerpt: "Update terbaru mengenai standar kualitas dan sertifikasi yang dibutuhkan untuk produk makanan dan minuman.",
            category: "Regulasi",
            date: "20 Nov 2025",
            image: "/images/semakmur/content_image/gambar-2.jpg",
        },
        {
            id: 3,
            title: "Kisah Sukses: Kopi Gayo Menunia Bersama Semakmur",
            excerpt: "Bagaimana petani kopi di Aceh berhasil meningkatkan nilai jual produk mereka hingga 300% melalui ekspor langsung.",
            category: "Inspirasi",
            date: "15 Nov 2025",
            image: "/images/semakmur/content_image/gambar-3.jpg",
        },
        {
            id: 4,
            title: "Tren Pasar Global: Produk Organik Makin Diminati",
            excerpt: "Analisis data permintaan pasar internasional terhadap produk pertanian organik dari Indonesia.",
            category: "Tren Pasar",
            date: "10 Nov 2025",
            image: "/images/semakmur/content_image/gambar-4.jpg",
        },
        {
            id: 5,
            title: "Digitalisasi Logistik: Kunci Efisiensi Ekspor",
            excerpt: "Pemanfaatan teknologi blockchain dan IoT dalam rantai pasok ekspor untuk transparansi dan kecepatan.",
            category: "Teknologi",
            date: "05 Nov 2025",
            image: "/images/semakmur/content_image/gambar-1.jpg",
        },
        {
            id: 6,
            title: "Pameran Dagang Internasional Wajib Dikunjungi 2025",
            excerpt: "Daftar event pameran dagang terbesar di Asia dan Eropa yang potensial untuk mencari buyer.",
            category: "Event",
            date: "01 Nov 2025",
            image: "/images/semakmur/content_image/gambar-2.jpg",
        },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors font-sans">
            <Head title="Artikel & Berita | Semakmur" />
            <Navbar theme={theme} toggleTheme={toggleTheme} />

            <main className="flex-grow">
                {/* Hero Section */}
                <section className="bg-blue-600 dark:bg-blue-900 py-20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div className="container mx-auto px-4 md:px-6 relative z-10 text-center text-white">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="max-w-3xl mx-auto space-y-6"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/30 border border-blue-400/30 text-blue-100 text-xs font-semibold tracking-wide uppercase">
                                Wawasan & Inspirasi
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                                Kabar Semakmur
                            </h1>
                            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
                                Informasi terbaru, panduan ekspor, dan kisah inspiratif untuk mendukung perjalanan bisnis Anda ke pasar global.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Articles Grid */}
                <section className="py-20">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {articles.map((article, index) => (
                                <motion.div
                                    key={article.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Card
                                        className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white dark:bg-slate-950 overflow-hidden group"
                                        renderImage={() => (
                                            <div className="relative h-48 overflow-hidden">
                                                <img
                                                    src={article.image}
                                                    alt={article.title}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                />
                                                <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                                    {article.category}
                                                </div>
                                            </div>
                                        )}
                                    >
                                        <div className="flex flex-col h-full p-2">
                                            <div className="mb-4">
                                                <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                                    {article.date}
                                                </span>
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                {article.title}
                                            </h3>
                                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-3 mb-6 flex-grow">
                                                {article.excerpt}
                                            </p>
                                            <a href="#" className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold text-sm hover:underline group/link">
                                                Baca Selengkapnya
                                                <svg className="w-4 h-4 ml-1 transition-transform group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                                            </a>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-16 text-center">
                            <Button size="xl" outline gradientDuoTone="cyanToBlue" className="rounded-full px-8">
                                Muat Lebih Banyak
                            </Button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Articles;
