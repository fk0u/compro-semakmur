import React, { useState } from "react";
import { Button } from "flowbite-react";
import { Link } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import MobileMenu from "./MobileMenu";

interface NavbarProps {
    theme: "light" | "dark";
    toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
    const { t, i18n } = useTranslation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
    };

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled
                ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm border-b dark:border-slate-800 py-2"
                : "bg-transparent border-b border-transparent py-4"
                }`}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-20">
                <a href="/" className="flex items-center gap-3 group relative z-50">
                    <img
                        src={theme === 'dark' ? "/images/semakmur/logo/logoType_DarkMode.png" : "/images/semakmur/logo/logoType.png"}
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
                        <Link
                            href="/articles"
                            className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors relative group"
                        >
                            {t("nav.articles")}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
                        </Link>
                    </nav>

                    {/* Language Switcher */}
                    <div className="hidden md:block">
                        <LanguageToggle language={i18n.language} changeLanguage={changeLanguage} />
                    </div>

                    <div className="flex items-center gap-4 pl-4 border-l border-slate-200 dark:border-slate-700">
                        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                        <Button
                            size="sm"
                            className="rounded-full px-6 bg-gradient-to-br from-[#2383F4] to-[#42D0A3] hover:shadow-lg hover:shadow-[#2383F4]/30 border-0 transition-all transform hover:-translate-y-0.5"
                            href="https://semakmur.com/"
                        >
                            {t("nav.open_semakmur")}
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
            <MobileMenu
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
                theme={theme}
                toggleTheme={toggleTheme}
                changeLanguage={changeLanguage}
                currentLanguage={i18n.language}
            />
        </header>
    );
};

export default Navbar;
