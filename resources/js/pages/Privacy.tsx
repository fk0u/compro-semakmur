import React, { useState, useEffect } from "react";
import { Head } from "@inertiajs/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslation } from "react-i18next";

const Privacy = () => {
    const { t, i18n } = useTranslation();
    const [theme, setTheme] = useState<"light" | "dark">((localStorage.getItem("theme") as "light" | "dark") || "light");

    useEffect(() => {
        if (theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-all duration-300 font-sans">
            <Head title="Kebijakan Privasi - Semakmur" />

            <Navbar theme={theme} toggleTheme={toggleTheme} />

            <main className="flex-grow pt-32 pb-20">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="bg-white dark:bg-slate-950 rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 dark:border-slate-800">
                        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-50 mb-8">
                            {t("privacy_page.title")}
                        </h1>

                        <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-slate-600 dark:text-slate-400">
                            <p>
                                {t("privacy_page.intro")}
                            </p>

                            {(t("privacy_page.sections", { returnObjects: true }) as any[]).map((section, index) => (
                                <div key={index}>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-8 mb-4">{section.title}</h3>
                                    <p>{section.content}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Privacy;
