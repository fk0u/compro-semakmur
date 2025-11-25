import React from "react";
import { useTranslation } from "react-i18next";

const Footer: React.FC = () => {
    const { t } = useTranslation();

    return (
        <footer className="bg-slate-900 text-white pt-20 pb-10 border-t border-slate-800">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1 space-y-6">
                        <img
                            src="/images/semakmur/logo/logoType.png"
                            alt="Semakmur Logo"
                            className="h-8 w-auto brightness-0 invert"
                        />
                        <p className="text-slate-400 text-sm leading-relaxed">
                            {t("footer.about")}
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">{t("footer.links.title")}</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><a href="/#about" className="hover:text-white transition-colors">{t("nav.about")}</a></li>
                            <li><a href="/#services" className="hover:text-white transition-colors">{t("nav.services")}</a></li>
                            <li><a href="/#faq" className="hover:text-white transition-colors">{t("nav.faq")}</a></li>
                            <li><a href="/#contact" className="hover:text-white transition-colors">{t("nav.contact")}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">{t("footer.legal.title")}</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-white transition-colors">{t("footer.legal.privacy")}</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">{t("footer.legal.terms")}</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">{t("footer.legal.cookie")}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">{t("footer.contact.title")}</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li className="flex items-start gap-3">
                                <span className="mt-1">📍</span>
                                <span>Jakarta, Indonesia</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span>📧</span>
                                <span>hello@semakmur.com</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span>📞</span>
                                <span>+62 822-5000-67</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
                    <div className="space-y-1">
                        <p className="text-sm text-slate-500">
                            © 2025 Semakmur. All rights reserved.
                        </p>
                        <p className="text-xs text-slate-600">
                            Powered by PT. Semakmur Trading
                        </p>
                    </div>
                    <div className="flex gap-6">
                        <a href="#" className="text-slate-400 hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors">LinkedIn</a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors">Facebook</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
