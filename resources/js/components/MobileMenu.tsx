import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Button } from 'flowbite-react';
import { X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
    theme: "light" | "dark";
    toggleTheme: () => void;
    changeLanguage: (lng: string) => void;
    currentLanguage: string;
}

const MobileMenu: React.FC<MobileMenuProps> = ({
    isOpen,
    onClose,
    theme,
    toggleTheme,
    changeLanguage,
    currentLanguage
}) => {
    const { t } = useTranslation();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const menuVariants: Variants = {
        closed: {
            opacity: 0,
            x: "100%",
            transition: {
                type: "spring",
                stiffness: 400,
                damping: 40,
                staggerChildren: 0.05,
                staggerDirection: -1
            }
        },
        open: {
            opacity: 1,
            x: "0%",
            transition: {
                type: "spring",
                stiffness: 400,
                damping: 40,
                staggerChildren: 0.07,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        closed: { opacity: 0, y: 20 },
        open: { opacity: 1, y: 0 }
    };



    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={menuVariants}
                    className="fixed inset-0 z-[100] bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl overflow-y-auto"
                >
                    <div className="min-h-screen flex flex-col p-6">
                        {/* Header */}
                        <div className="flex justify-between items-center mb-8">
                            <motion.div variants={itemVariants}>
                                <img
                                    src={theme === 'dark' ? "/images/semakmur/logo/logoType_DarkMode.png" : "/images/semakmur/logo/logoType.png"}
                                    alt="Semakmur"
                                    className="h-8 w-auto"
                                />
                            </motion.div>
                            <motion.button
                                variants={itemVariants}
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            >
                                <X className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                            </motion.button>
                        </div>

                        {/* Navigation Links */}
                        <nav className="flex flex-col gap-4 mb-8">
                            {["about", "services", "faq", "contact"].map((item) => (
                                <motion.a
                                    key={item}
                                    href={`/#${item}`}
                                    onClick={onClose}
                                    variants={itemVariants}
                                    className="text-2xl font-bold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                >
                                    {t(`nav.${item}`)}
                                </motion.a>
                            ))}
                            <motion.div variants={itemVariants}>
                                <Link
                                    href="/articles"
                                    onClick={onClose}
                                    className="text-2xl font-bold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                >
                                    {t("nav.articles")}
                                </Link>
                            </motion.div>
                        </nav>

                        {/* Controls */}
                        <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center mb-8 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                            <div className="flex-1">
                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">{t("nav.theme_mode")}</span>
                                <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                            </div>
                            <div className="w-px h-10 bg-slate-200 dark:bg-slate-700 mx-2"></div>
                            <div className="flex-1">
                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">Language</span>
                                <LanguageToggle language={currentLanguage} changeLanguage={changeLanguage} />
                            </div>
                        </motion.div>



                        {/* CTA */}
                        <motion.div variants={itemVariants} className="mt-auto">
                            <Button
                                size="xl"
                                className="w-full rounded-xl bg-gradient-to-br from-[#2383F4] to-[#42D0A3] shadow-lg shadow-[#2383F4]/30 border-0"
                                href="/#contact"
                                onClick={onClose}
                            >
                                {t("hero.cta_primary")}
                            </Button>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
};

export default MobileMenu;
