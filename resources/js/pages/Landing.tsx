import React, { useEffect, useState } from "react";
import { Head, useForm, usePage } from "@inertiajs/react";
import { Button, Card } from "flowbite-react";
import { motion, AnimatePresence, useInView, animate } from "framer-motion";
import type { Variants } from "framer-motion";
import { useTranslation } from "react-i18next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import VideoCard from "../components/VideoCard";
import "./../i18n";

declare var route: any;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const Counter = ({ from, to, duration = 2 }: { from: number; to: number; duration?: number }) => {
  const nodeRef = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    const node = nodeRef.current;
    if (!node) return;

    const controls = animate(from, to, {
      duration,
      onUpdate(value) {
        node.textContent = Math.floor(value).toLocaleString("id-ID");
      },
    });

    return () => controls.stop();
  }, [from, to, duration, isInView]);

  return <span ref={nodeRef} />;
};

const ChatFAB = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const messages = t("fab.messages", { returnObjects: true }) as string[];

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 w-80 mb-2"
          >
            <div className="flex items-center gap-3 mb-4 border-b border-slate-100 dark:border-slate-700 pb-3">
              <div className="relative">
                <img src="/images/semakmur/maskot_sima/sima-customer-service-1.png" alt="CS" className="w-10 h-10 rounded-full bg-blue-100 p-1" />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{t("fab.team")}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t("fab.status")}</p>
              </div>
            </div>
            <div className="space-y-3 mb-4">
              <div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-tr-xl rounded-bl-xl rounded-br-xl text-sm text-slate-200 dark:text-slate-400">
                {t("fab.greeting")}
              </div>
            </div>
            <a
              href="https://wa.me/62822500067"
              target="_blank"
              rel="noreferrer"
              className="block w-full text-center rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-2 text-sm font-medium transition-colors"
            >
              {t("fab.cta")}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3">
        <AnimatePresence mode="wait">
          {!isOpen && (
            <motion.div
              key={messageIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="bg-white dark:bg-slate-800 px-4 py-2 rounded-full shadow-lg border border-slate-100 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hidden md:block"
            >
              {messages[messageIndex]}
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
          )}
        </button>
      </div>
    </div>
  );
};

const Landing: React.FC = () => {
  const { t, i18n } = useTranslation();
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

  const { props } = usePage();
  const { flash } = props as any;

  // Contact Form
  const { data, setData, post, processing, errors, reset, wasSuccessful } = useForm({
    name: "",
    email: "",
    brand: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post("/contact", {
      onSuccess: () => reset(),
      preserveScroll: true,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors font-sans overflow-x-hidden scroll-smooth">
      <Head title="Semakmur | Marketplace Ekspor Indonesia" />

      {/* NAVBAR */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 pt-12 pb-20 lg:pt-24 lg:pb-40">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-500/10 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-cyan-500/10 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            className="space-y-6 md:space-y-8 relative text-center lg:text-left order-2 lg:order-1"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
          >
            {/* Mascot Floating (Desktop) */}
            <motion.img
              src="/images/semakmur/maskot_sima/pose-1.png"
              alt="Sima Mascot"
              className="absolute -top-24 -left-12 w-32 h-auto hidden lg:block opacity-0 lg:opacity-100"
              initial={{ opacity: 0, y: 20, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            />

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-300 text-xs font-bold tracking-wide uppercase shadow-sm mx-auto lg:mx-0">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              {t("hero.badge")}
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-slate-50 leading-[1.15] tracking-tight">
              {t("hero.title")}
            </h1>

            <p className="text-base md:text-xl text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed mx-auto lg:mx-0">
              {t("hero.subtitle")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="xl"
                className="rounded-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-xl shadow-blue-500/25 border-0 transition-all hover:scale-105 px-8 w-full sm:w-auto"
                href="#contact"
              >
                {t("hero.cta_primary")}
              </Button>
              <Button
                color="light"
                size="xl"
                href="#about"
                className="rounded-full border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all hover:scale-105 px-8 w-full sm:w-auto"
              >
                {t("hero.cta_secondary")}
              </Button>
            </div>

            <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-4 uppercase tracking-wider">
                {t("hero.app_available")}
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <button className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 w-full sm:w-auto justify-center sm:justify-start">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm13.63 10.185l-2.816-2.818-8.56 8.563c.413.433 1.07.51 1.57.186l9.806-5.93zm0 0L7.434 2.069a1.12 1.12 0 0 0-1.57.186l8.561 8.562 2.814-2.818zm1.218 1.219l-2.17 2.172 5.26 3.18c.638.386.638 1.01 0 1.396l-3.09 1.87-3.09-5.222z" /></svg>
                  <div className="text-left leading-none">
                    <div className="text-[10px] uppercase opacity-80 font-medium">Get it on</div>
                    <div className="text-sm font-bold">Google Play</div>
                  </div>
                </button>
                <button className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 w-full sm:w-auto justify-center sm:justify-start">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.21-1.96 1.07-3.11-1.05.05-2.31.71-3.06 1.61-.69.8-1.26 2.05-1.1 3.15 1.17.09 2.37-.79 3.09-1.65" /></svg>
                  <div className="text-left leading-none">
                    <div className="text-[10px] uppercase opacity-80 font-medium">Download on the</div>
                    <div className="text-sm font-bold">App Store</div>
                  </div>
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative order-1 lg:order-2"
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl shadow-blue-500/20 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <img
                src="/images/semakmur/content_image/gambar-3.jpg"
                alt="Semakmur Expo"
                className="w-full aspect-[3/2] object-cover hover:scale-105 transition-transform duration-700"
              />
              {/* Floating Badge */}
              <div className="absolute bottom-6 right-6 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 max-w-[220px] hidden sm:block">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Ekspor</p>
                    <p className="text-xl font-bold text-slate-900 dark:text-slate-50">25+ Negara</p>
                  </div>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full w-[85%]" />
                </div>
              </div>
            </div>

            {/* Mobile Mascot */}
            <img
              src="/images/semakmur/maskot_sima/pose-1.png"
              alt="Sima Mascot"
              className="absolute -bottom-10 -left-4 w-28 h-auto lg:hidden z-20 drop-shadow-lg"
            />

            {/* Decorative blobs */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-yellow-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
          </motion.div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="bg-blue-600 dark:bg-blue-900 py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-center text-white">
            {[
              { val: 1961, suffix: "", label: t("stats.founded") },
              { val: 60, suffix: "+", label: t("stats.experience") },
              { val: 25, suffix: "+", label: t("stats.countries") },
              { val: 24, suffix: "/7", label: t("stats.support") },
              { val: 100, suffix: "%", label: t("stats.commitment") },
            ].map((stat, idx) => (
              <div key={idx} className="space-y-2 group cursor-default">
                <p className="text-3xl lg:text-5xl font-bold tracking-tight group-hover:scale-110 transition-transform">
                  <Counter from={0} to={stat.val} />{stat.suffix}
                </p>
                <p className="text-xs lg:text-sm text-blue-100 font-medium uppercase tracking-wider opacity-90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="bg-white dark:bg-slate-950 py-24 lg:py-32 relative">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="grid lg:grid-cols-2 gap-16 items-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-8 relative">
              {/* Mascot Thinking */}
              <img
                src="/images/semakmur/maskot_sima/pose-12.png"
                alt="Sima Thinking"
                className="absolute -top-32 -right-10 w-32 h-auto hidden lg:block opacity-90"
              />

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-300 text-xs font-semibold tracking-wide uppercase">
                {t("about.badge")}
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-50 leading-tight">
                {t("about.title")}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {t("about.desc")}
              </p>

              <div className="p-8 rounded-3xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-sm font-bold text-blue-800 dark:text-blue-300 uppercase tracking-wider mb-3">{t("about.mission_badge")}</h3>
                  <p className="text-lg text-slate-700 dark:text-slate-300 italic font-medium">
                    "{t("about.mission_desc")}"
                  </p>
                </div>
                {/* Decorative Icon */}
                <div className="absolute -bottom-4 -right-4 text-9xl opacity-5 text-blue-500">
                  🎯
                </div>
              </div>
            </div>

            <div className="grid gap-6">
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { title: t("about.card_1_title"), desc: t("about.card_1_desc"), icon: "🌍" },
                  { title: t("about.card_2_title"), desc: t("about.card_2_desc"), icon: "⚖️" },
                ].map((val, i) => (
                  <Card key={i} className="border-0 shadow-xl shadow-slate-200/50 dark:shadow-none bg-white dark:bg-slate-900 hover:-translate-y-1 transition-transform duration-300">
                    <div className="text-4xl mb-3">{val.icon}</div>
                    <h4 className="font-bold text-lg text-slate-900 dark:text-slate-100">{val.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{val.desc}</p>
                  </Card>
                ))}
              </div>
              <Card className="border-0 shadow-xl shadow-blue-500/20 dark:shadow-none bg-gradient-to-br from-blue-600 to-blue-700 text-white overflow-hidden relative">
                <div className="flex items-center gap-6 relative z-10">
                  <div className="text-5xl">🚀</div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">{t("about.card_3_title")}</h4>
                    <p className="text-blue-100 text-sm leading-relaxed">{t("about.card_3_desc")}</p>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="bg-slate-50 dark:bg-slate-900 py-24 lg:py-32 relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] dark:opacity-[0.05]"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-wide uppercase">
              {t("packages.badge")}
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-50">
              {t("packages.title")}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              {t("packages.subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10 mb-8">
            {/* Starter Package */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white dark:bg-slate-950 rounded-[2rem] overflow-hidden group">
                <div className="p-8 space-y-6 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">🌱</div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{t("packages.starter.title")}</h3>
                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-1">{t("packages.starter.subtitle")}</p>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed flex-grow">
                    {t("packages.starter.desc")}
                  </p>
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                    <h4 className="font-bold text-lg mb-4 text-slate-900 dark:text-slate-100">Konsultasi</h4>
                    <p className="text-slate-500 text-sm mb-6">Gratis</p>
                    <Button className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white border-0 transition-colors shadow-lg shadow-blue-500/20">
                      {t("packages.starter.cta")}
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Professional Package */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-blue-600 to-cyan-500 rounded-[2rem] blur-xl opacity-20"></div>
              <Card className="relative h-full border-0 bg-blue-600 text-white rounded-[2rem] overflow-hidden z-10 hover:scale-[1.02] transition-transform duration-500 shadow-2xl shadow-blue-500/30">
                <div className="p-8 space-y-6 flex flex-col h-full">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-3xl font-bold text-white">{t("packages.professional.title")}</h3>
                      <p className="text-blue-100 mt-1 max-w-xs">{t("packages.professional.desc")}</p>
                    </div>
                    <div className="text-xs font-bold bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full uppercase tracking-wider">
                      FITUR LENGKAP
                    </div>
                  </div>

                  <div className="flex-grow space-y-4 py-4">
                    {(t("packages.professional.features", { returnObjects: true }) as string[]).map((feature, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm text-white/90">
                        <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                        </div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-white/20">
                    <h4 className="font-bold text-3xl mb-1">Premium <span className="text-lg font-normal opacity-80">Package</span></h4>
                    <Button className="w-full mt-6 rounded-xl bg-white text-blue-600 hover:bg-blue-50 border-0 shadow-lg">
                      {t("packages.professional.cta")}
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Enterprise Package (Full Width) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white dark:bg-slate-950 rounded-[2rem] overflow-hidden group relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 dark:bg-slate-900 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
              <div className="p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-16 relative z-10">
                <div className="flex-1 text-center md:text-left space-y-4">
                  <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100">{t("packages.enterprise.title")}</h3>
                  <p className="text-lg text-slate-500 dark:text-slate-400 font-medium">{t("packages.enterprise.subtitle")}</p>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                    {t("packages.enterprise.desc")}
                  </p>
                </div>

                <div className="flex-1 w-full md:w-auto">
                  <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800">
                    <ul className="grid sm:grid-cols-2 gap-4 mb-8">
                      {(t("packages.enterprise.features", { returnObjects: true }) as string[]).map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                          <svg className="w-5 h-5 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button size="xl" className="w-full rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-purple-600 dark:hover:bg-purple-600 text-white border-0 transition-colors shadow-lg">
                      {t("packages.enterprise.cta")}
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* YOUTUBE SECTION */}
      <section className="bg-white dark:bg-slate-950 py-24 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-semibold tracking-wide uppercase">
              {t("youtube.badge")}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-50 leading-tight">
              {t("youtube.title")}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {t("youtube.desc")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 lg:row-span-2"
            >
              <VideoCard
                videoId="aRbZ9uQGTJw"
                title="Grand Opening Semakmur"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <VideoCard
                videoId="LLEJEnheQxI"
                title="How To Register Semakmur Account"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <VideoCard
                videoId="2n4V-g6H63w"
                title="Cara Mendaftar Akun Semakmur"
              />
            </motion.div>
          </div>

          <div className="mt-12 text-center">
            <a
              className="inline-flex items-center justify-center rounded-full px-8 py-4 text-xl font-medium text-white bg-red-600 hover:bg-red-700 shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all transform hover:-translate-y-1"
              href="https://www.youtube.com/@SEMAKMUR_ID"
              target="_blank"
              rel="noreferrer"
            >
              {t("youtube.cta")}
            </a>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="bg-slate-50 dark:bg-slate-900 py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6 space-y-20">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-wide uppercase">
              {t("how_it_works.badge")}
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-50">
              {t("how_it_works.title")}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              {t("how_it_works.subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -z-0" />
            {/* Connecting Line (Mobile) */}
            <div className="block lg:hidden absolute top-0 left-1/2 w-0.5 h-full bg-slate-200 dark:bg-slate-800 -z-0 -translate-x-1/2" />

            {(t("how_it_works.steps", { returnObjects: true }) as any[]).map((item, index) => (
              <motion.div
                key={index}
                className="relative z-10 bg-white dark:bg-slate-950 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-20 h-20 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-3xl font-bold mb-6 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="bg-white dark:bg-slate-950 py-24 lg:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-wide uppercase">
              {t("process.badge")}
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-50">
              {t("process.title")}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              {t("process.subtitle")}
            </p>
          </div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-slate-100 dark:bg-slate-800 hidden md:block" />

            <div className="space-y-12 md:space-y-24">
              {(t("process.steps", { returnObjects: true }) as any[]).map((item, idx) => (
                <motion.div
                  key={idx}
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className={`flex-1 text-center ${idx % 2 !== 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">{item.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>

                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shadow-xl shadow-blue-500/30 border-4 border-white dark:border-slate-900">
                      {idx + 1}
                    </div>
                  </div>

                  <div className={`flex-1 text-center ${idx % 2 !== 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="inline-block px-6 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                      <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold mb-1">Timeline</p>
                      <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{item.time}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE SECTION */}
      <section className="bg-slate-50 dark:bg-slate-900 py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-50">
              {t("why_choose.title")}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              {t("why_choose.subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(t("why_choose.items", { returnObjects: true }) as any[]).map((item, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white dark:bg-slate-950">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="bg-white dark:bg-slate-950 py-24 lg:py-32 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-wide uppercase">
                {t("contact.badge")}
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-50">
                {t("contact.title")}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {t("contact.desc")}
              </p>

              <div className="space-y-6 pt-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 text-xl">📍</div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100">{t("contact.info.office")}</h4>
                    <p className="text-slate-600 dark:text-slate-400">Jakarta, Indonesia</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 text-xl">📧</div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100">{t("contact.info.email")}</h4>
                    <p className="text-slate-600 dark:text-slate-400">hello@semakmur.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 text-xl">📞</div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100">{t("contact.info.phone")}</h4>
                    <p className="text-slate-600 dark:text-slate-400">+62 822-5000-67</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl">
              {flash?.success && (
                <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-xl border border-green-200">
                  {flash.success}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{t("contact.form.name")}</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={data.name}
                      onChange={e => setData('name', e.target.value)}
                    />
                    {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{t("contact.form.email")}</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={data.email}
                      onChange={e => setData('email', e.target.value)}
                    />
                    {errors.email && <div className="text-red-500 text-sm">{errors.email}</div>}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{t("contact.form.brand")}</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    value={data.brand}
                    onChange={e => setData('brand', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{t("contact.form.message")}</label>
                  <textarea
                    rows={4}
                    placeholder={t("contact.form.message_placeholder")}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    value={data.message}
                    onChange={e => setData('message', e.target.value)}
                  ></textarea>
                  {errors.message && <div className="text-red-500 text-sm">{errors.message}</div>}
                </div>
                <Button
                  type="submit"
                  size="xl"
                  className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20"
                  disabled={processing}
                >
                  {t("contact.form.submit")}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-50 dark:bg-slate-950"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="relative rounded-[3rem] overflow-hidden bg-blue-600 dark:bg-blue-900 shadow-2xl shadow-blue-500/30">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-black/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none"></div>

            <div className="grid lg:grid-cols-2 gap-12 items-center p-12 lg:p-20 relative z-10">
              <div className="space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/20 text-white text-xs font-semibold tracking-wide uppercase backdrop-blur-sm">
                  ✨ Join Our Community
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  {t("newsletter.title")}
                </h2>
                <p className="text-blue-100 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                  {t("newsletter.subtitle")}
                </p>
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-blue-600 dark:border-blue-900 bg-slate-200 flex items-center justify-center overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-blue-600 dark:border-blue-900 bg-white text-blue-600 flex items-center justify-center text-xs font-bold">
                      2k+
                    </div>
                  </div>
                  <p className="text-white/80 text-sm flex items-center">Bergabung dengan 2,000+ eksportir lainnya</p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-xl">
                <form className="space-y-4">
                  <div>
                    <label className="sr-only">Email address</label>
                    <input
                      type="email"
                      placeholder={t("newsletter.placeholder")}
                      className="w-full px-6 py-4 rounded-xl border-0 focus:ring-2 focus:ring-white/50 bg-white/90 text-slate-900 placeholder-slate-500 shadow-inner"
                    />
                  </div>
                  <Button size="xl" className="w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white border-0 shadow-lg transform transition-transform hover:-translate-y-1">
                    {t("newsletter.cta")}
                  </Button>
                  <p className="text-xs text-blue-100 text-center mt-4">
                    {t("newsletter.disclaimer")}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <Footer />

      <ChatFAB />
    </div>
  );
};

export default Landing;
