import React, { useState } from "react";
import { Button } from "flowbite-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";

interface NavbarProps {
    theme: "light" | "dark";
    toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
    const { t, i18n } = useTranslation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
    };

    return (
        <header className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur sticky top-0 z-50 dark:border-slate-800 transition-all duration-300">
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-20">
                <a href="/" className="flex items-center gap-3 group relative z-50">
                    <img
                        src="/images/semakmur/logo/logoType.png"
                        alt="Semakmur Logo"
                        className="h-8 md:h-10 w-auto transition-transform group-hover:scale-105"
                    />
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <nav className="flex gap-6">
                        {["about", "services", "faq", "contact"].map((item) => (
                            <a
                                key={item}
                                href={`/#${item}`}
                                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors relative group"
                            >
                                {t(`nav.${item}`)}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
                            </a>
                        ))}
                        <a
                            href="/artikel"
                            className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors relative group"
                        >
                            Artikel
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
                        </a>
                    </nav>

                    {/* Language Switcher */}
                    <div className="hidden md:block">
                        <LanguageToggle language={i18n.language} changeLanguage={changeLanguage} />
                    </div>

                    <div className="flex items-center gap-4 pl-4 border-l border-slate-200 dark:border-slate-700">
                        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                        <Button size="sm" className="rounded-full px-6 bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all transform hover:-translate-y-0.5">
                            Login
                        </Button>
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="flex items-center gap-4 md:hidden relative z-50">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 text-slate-600 dark:text-slate-300 focus:outline-none"
                    >
                        <div className="w-6 h-6 flex flex-col justify-center gap-1.5">
                            <motion.span
                                animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                                className="block w-full h-0.5 bg-current rounded-full origin-center transition-transform"
                            />
                            <motion.span
                                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                                className="block w-full h-0.5 bg-current rounded-full transition-opacity"
                            />
                            <motion.span
                                animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                                className="block w-full h-0.5 bg-current rounded-full origin-center transition-transform"
                            />
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-0 left-0 w-full h-screen bg-white dark:bg-slate-950 pt-24 px-6 flex flex-col gap-8 md:hidden z-40"
                    >
                        <nav className="flex flex-col gap-6 text-lg font-medium text-center">
                            {["about", "services", "faq", "contact"].map((item) => (
                                <a
                                    key={item}
                                    href={`/#${item}`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-slate-900 dark:text-slate-100 py-2 border-b border-slate-100 dark:border-slate-800"
                                >
                                    {t(`nav.${item}`)}
                                </a>
                            ))}
                            <a
                                href="/artikel"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-slate-900 dark:text-slate-100 py-2 border-b border-slate-100 dark:border-slate-800"
                            >
                                Artikel
                            </a>
                        </nav>
                        <div className="flex justify-center gap-4">
                            <button onClick={() => changeLanguage("id")} className={`px-4 py-2 rounded-lg ${i18n.language === 'id' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100'}`}>ID</button>
                            <button onClick={() => changeLanguage("en")} className={`px-4 py-2 rounded-lg ${i18n.language === 'en' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100'}`}>EN</button>
                        </div>
                        <Button
                            size="lg"
                            color="blue"
                            className="rounded-xl w-full shadow-lg shadow-blue-500/20"
                            href="/#contact"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {t("hero.cta_primary")}
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
