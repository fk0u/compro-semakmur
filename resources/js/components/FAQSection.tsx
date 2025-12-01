import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Plus, Minus } from 'lucide-react';
import SectionBadge from './SectionBadge';

const FAQItem = ({ item, index }: { item: any, index: number }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="mb-4"
        >
            <div
                className={`group rounded-2xl border transition-all duration-300 ${isOpen
                        ? 'bg-white dark:bg-slate-900 border-blue-200 dark:border-blue-800 shadow-lg shadow-blue-500/5'
                        : 'bg-slate-50 dark:bg-slate-900/50 border-transparent hover:bg-white dark:hover:bg-slate-900 hover:border-slate-200 dark:hover:border-slate-800'
                    }`}
            >
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                    <span className={`text-lg font-bold transition-colors duration-300 ${isOpen ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-slate-100'
                        }`}>
                        {item.q}
                    </span>
                    <div className={`flex-shrink-0 ml-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen
                            ? 'bg-blue-600 text-white rotate-180'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                        }`}>
                        {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </div>
                </button>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                        >
                            <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
                                {item.a}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

const FAQSection = () => {
    const { t } = useTranslation();

    return (
        <section id="faq" className="bg-white dark:bg-slate-950 py-24 lg:py-32 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-64 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-[#42D0A3]/5 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <SectionBadge>
                            {t("faq.badge") || "FAQ"}
                        </SectionBadge>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-50 mt-6 mb-4">
                            {t("faq.title")}
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-300">
                            {t("faq.subtitle")}
                        </p>
                    </motion.div>
                </div>

                <div className="max-w-3xl mx-auto">
                    {(t("faq.items", { returnObjects: true }) as any[]).map((item, index) => (
                        <FAQItem key={index} item={item} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
