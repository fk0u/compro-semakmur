import React from "react";
import { Link } from "@inertiajs/react";
import { useTranslation } from "react-i18next";
import { MapPin, Mail, Phone } from "lucide-react";

const Footer: React.FC = () => {
    const { t } = useTranslation();

    return (
        <footer className="bg-slate-900 text-white pt-20 pb-10 border-t border-slate-800">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    {/* Logo & Description */}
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

                    {/* Layanan */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">{t("footer.services")}</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><a href="/#about" className="hover:text-white transition-colors">{t("footer.features")}</a></li>
                            <li><a href="/#packages" className="hover:text-white transition-colors">{t("footer.packages")}</a></li>
                            <li><a href="/#how-it-works" className="hover:text-white transition-colors">{t("footer.how_to_join")}</a></li>
                            <li><a href="/#process" className="hover:text-white transition-colors">{t("footer.process")}</a></li>
                            <li><a href="/#faq" className="hover:text-white transition-colors">{t("footer.faq")}</a></li>
                            <li><Link href="/articles" className="hover:text-white transition-colors">{t("nav.articles")}</Link></li>
                        </ul>
                    </div>

                    {/* Perusahaan */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">{t("footer.company")}</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><a href="/#about" className="hover:text-white transition-colors">{t("footer.about_us")}</a></li>
                            <li><a href="/#contact" className="hover:text-white transition-colors">{t("footer.contact_us")}</a></li>
                            <li><Link href="/syarat-ketentuan" className="hover:text-white transition-colors">{t("footer.terms")}</Link></li>
                            <li><Link href="/kebijakan-privasi" className="hover:text-white transition-colors">{t("footer.privacy")}</Link></li>
                            <li><a href="#" className="hover:text-white transition-colors">{t("footer.partnership")}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">{t("footer.contact.title")}</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                <span>Tanjung Priok<br />Jakarta Utara, Indonesia</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 flex-shrink-0" />
                                <a href="mailto:semakmurindonesia@gmail.com" className="hover:text-white transition-colors">semakmurindonesia@gmail.com</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 flex-shrink-0" />
                                <a href="tel:+6282250067" className="hover:text-white transition-colors">+62 822-5000-67</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
                    <div className="space-y-1">
                        <p className="text-sm text-slate-500">
                            {t("footer.rights")}
                        </p>
                        <p className="text-xs text-slate-600">
                            {t("footer.powered_by")}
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
