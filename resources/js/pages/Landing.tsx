import React, { useEffect, useState } from "react";
import { Head, useForm, usePage, Link } from "@inertiajs/react";
import { Button, Card, Accordion, AccordionPanel, AccordionTitle, AccordionContent } from "flowbite-react";
import { motion, AnimatePresence, useInView, animate } from "framer-motion";
import type { Variants } from "framer-motion";
import { useTranslation } from "react-i18next";
import { MapPin, Mail, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VideoCard from "@/components/VideoCard";
import ImageWithSkeleton from "@/components/ImageWithSkeleton";
import YouTubeModal from "@/components/YouTubeModal";
import RocketAnimation from "@/components/RocketAnimation";
import ChatWidget from "@/Components/ChatWidget";
import ArticleCard from "@/components/ArticleCard";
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

const Counter = ({ from, to, duration = 2, disableFormatting = false }: { from: number; to: number; duration?: number; disableFormatting?: boolean }) => {
  const nodeRef = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    const node = nodeRef.current;
    if (!node) return;

    const controls = animate(from, to, {
      duration,
      onUpdate(value) {
        const val = Math.floor(value);
        node.textContent = disableFormatting ? val.toString() : val.toLocaleString("id-ID");
      },
    });

    return () => controls.stop();
  }, [from, to, duration, isInView, disableFormatting]);

  return <span ref={nodeRef} />;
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
  const { flash, articles } = props as any;

  // Contact Form
  const { data, setData, post, processing, errors, reset, wasSuccessful } = useForm({
    name: "",
    email: "",
    brand: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(route('contact.send'), {
      onSuccess: () => reset(),
    });
  };

  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const handlePlayVideo = (videoId: string) => {
    setActiveVideoId(videoId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-all duration-300 font-sans overflow-x-hidden scroll-smooth">
      <Head title="Semakmur | Marketplace Ekspor Indonesia" />

      {/* NAVBAR */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 pt-12 pb-20 lg:pt-24 lg:pb-40">
        {/* ... (Hero content unchanged) ... */}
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


            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600 dark:bg-blue-900/30 border-2 border-blue-700 dark:border-blue-700 text-white dark:text-blue-200 text-xs font-extrabold tracking-wide uppercase shadow-sm mx-auto lg:mx-0">
              <span className="w-2 h-2 rounded-full bg-white dark:bg-blue-400 animate-pulse" />
              {t("hero.badge")}
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-slate-50 leading-[1.15] tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-blue-600 to-slate-900 dark:from-white dark:via-blue-400 dark:to-white animate-gradient-x bg-[length:200%_auto]">
                {t("hero.title")}
              </span>
            </h1>

            <p className="text-base md:text-xl text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed mx-auto lg:mx-0">
              {t("hero.subtitle")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="xl"
                className="rounded-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-none border-0 transition-all hover:scale-105 px-8 w-full sm:w-auto"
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
                <button className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition shadow-none hover:shadow-none transform hover:-translate-y-0.5 w-full sm:w-auto justify-center sm:justify-start">
                  <svg className="w-6 h-6" viewBox="0 0 512 512" fill="currentColor">
                    <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
                  </svg>
                  <div className="text-left leading-none">
                    <div className="text-[10px] uppercase opacity-80 font-medium">Get it on</div>
                    <div className="text-sm font-bold">Google Play</div>
                  </div>
                </button>
                <button className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition shadow-none hover:shadow-none transform hover:-translate-y-0.5 w-full sm:w-auto justify-center sm:justify-start">
                  <svg className="w-6 h-6" viewBox="0 0 384 512" fill="currentColor">
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                  </svg>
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
            <div className="relative z-10">
              <div className="relative">
                <ImageWithSkeleton
                  src="/images/semakmur/content_image/gambar-3.jpg"
                  alt="Semakmur Expo 1"
                  className="relative z-20 w-[85%] rounded-[2rem] shadow-2xl border-4 border-white dark:border-slate-800 object-cover aspect-[4/3]"
                />
              </div>
            </div>

            {/* Decorative blobs */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-yellow-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
          </motion.div>
        </div>
      </section>
      {/* STATS SECTION */}
      <section className="bg-blue-600 dark:bg-blue-900 py-12 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        </div>

        {/* Rocket Animation */}
        <RocketAnimation />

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
                  <Counter from={0} to={stat.val} disableFormatting={stat.label === t("stats.founded")} />{stat.suffix}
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


              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600 dark:bg-blue-900/30 border-2 border-blue-700 dark:border-blue-700 text-white dark:text-blue-200 text-xs font-bold tracking-wide uppercase">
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
                  <Card key={i} className="border-0 shadow-none dark:shadow-none bg-white dark:bg-slate-900 hover:-translate-y-1 transition-transform duration-300">
                    <div className="text-4xl mb-3">{val.icon}</div>
                    <h4 className="font-bold text-lg text-slate-900 dark:text-slate-100">{val.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{val.desc}</p>
                  </Card>
                ))}
              </div>
              <Card className="border-0 shadow-none dark:shadow-none bg-gradient-to-br from-blue-600 to-blue-700 text-white overflow-hidden relative">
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
      <section id="services" className="bg-white dark:bg-slate-950 py-20 lg:py-28 relative">
        <div className="container mx-auto px-4 md:px-6">
          {/* Header - Centered */}
          <div className="max-w-3xl mx-auto mb-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block mb-4">
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 tracking-wide uppercase">
                  {t("packages.badge")}
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-50 mb-6 leading-tight">
                {t("packages.title")}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                {t("packages.subtitle")}
              </p>
            </motion.div>
          </div>

          {/* Packages - Balanced Grid */}
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Starter Package */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="h-full bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors duration-300 flex flex-col">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                      {t("packages.starter.title")}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {t("packages.starter.subtitle")}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-2xl flex-shrink-0">
                    🌱
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed flex-grow">
                  {t("packages.starter.desc")}
                </p>

                <div className="pt-6 border-t border-slate-200 dark:border-slate-800 mt-auto">
                  <div className="mb-6">
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                      {t("packages.consultation")}
                    </p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                      {t("packages.free")}
                    </p>
                  </div>
                  <Button
                    className="w-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 border-0 rounded-xl"
                  >
                    {t("packages.starter.cta")}
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Professional Package - Featured */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="relative h-full bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 rounded-2xl p-8 lg:p-10 text-white overflow-hidden flex flex-col">
                {/* Subtle Pattern */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

                <div className="relative flex-grow">
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex-1">
                      <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold mb-4">
                        RECOMMENDED
                      </div>
                      <h3 className="text-3xl lg:text-4xl font-bold mb-2">
                        {t("packages.professional.title")}
                      </h3>
                      <p className="text-blue-100 text-base">
                        {t("packages.professional.desc")}
                      </p>
                    </div>
                    <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl flex-shrink-0 ml-4">
                      💼
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4 mb-10">
                    {(t("packages.professional.features", { returnObjects: true }) as string[]).map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-white flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm text-white/95 leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative pt-6 border-t border-white/20 mt-auto">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-sm text-blue-100 mb-1">Starting from</p>
                      <p className="text-3xl font-bold">{t("packages.premium_package")}</p>
                    </div>
                    <Button
                      className="bg-white text-blue-600 hover:bg-blue-50 border-0 rounded-xl font-semibold"
                      size="lg"
                    >
                      {t("packages.professional.cta")}
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Enterprise Package - Full Width */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 lg:p-10 border border-slate-200 dark:border-slate-800">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-3xl">
                        🚀
                      </div>
                      <div>
                        <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-slate-100">
                          {t("packages.enterprise.title")}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400">
                          {t("packages.enterprise.subtitle")}
                        </p>
                      </div>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                      {t("packages.enterprise.desc")}
                    </p>
                    <Button
                      className="bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white border-0 rounded-xl"
                      size="lg"
                    >
                      {t("packages.enterprise.cta")}
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {(t("packages.enterprise.features", { returnObjects: true }) as string[]).map((feature, i) => (
                      <div key={i} className="flex items-start gap-3 p-4 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
                        <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm text-slate-700 dark:text-slate-300 leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* YOUTUBE SECTION */}
      <section className="bg-white dark:bg-slate-950 py-24 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600 dark:bg-blue-900/30 border-2 border-blue-700 dark:border-blue-700 text-white dark:text-blue-200 text-xs font-bold tracking-wide uppercase">
              {t("youtube.badge")}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-50 leading-tight">
              {t("youtube.title")}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {t("youtube.desc")}
            </p>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 -mx-4 px-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 md:pb-0 md:mx-0 md:px-0 md:overflow-visible scrollbar-hide">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="snap-center flex-shrink-0 w-[85vw] md:w-auto lg:col-span-2 lg:row-span-2"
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
              className="snap-center flex-shrink-0 w-[85vw] md:w-auto"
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
              className="snap-center flex-shrink-0 w-[85vw] md:w-auto"
            >
              <VideoCard
                videoId="2n4V-g6H63w"
                title="Cara Mendaftar Akun Semakmur"
              />
            </motion.div>
          </div>

          <div className="mt-12 text-center">
            <a
              className="inline-flex items-center justify-center rounded-full px-8 py-4 text-xl font-medium text-white bg-blue-600 hover:bg-blue-700 shadow-none transition-all transform hover:-translate-y-1"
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

      <section className="bg-slate-50 dark:bg-slate-900 py-24 lg:py-32 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] dark:opacity-[0.03]"></div>
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-indigo-500/5 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          {/* Header */}
          <motion.div
            className="text-center max-w-3xl mx-auto space-y-6 mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold tracking-wide uppercase shadow-lg shadow-blue-500/30">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              {t("how_it_works.badge")}
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-slate-50 leading-tight">
              {t("how_it_works.title")}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              {t("how_it_works.subtitle")}
            </p>
          </motion.div>

          {/* Steps Grid */}
          <div className="relative max-w-6xl mx-auto">
            {/* Animated Connecting Line - Desktop */}
            <svg className="hidden lg:block absolute top-24 left-0 w-full h-2 -z-0" style={{ height: '2px' }}>
              <motion.line
                x1="12.5%"
                y1="1"
                x2="87.5%"
                y2="1"
                stroke="currentColor"
                strokeWidth="2"
                className="text-slate-200 dark:text-slate-700"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.line
                x1="12.5%"
                y1="1"
                x2="87.5%"
                y2="1"
                stroke="url(#gradient)"
                strokeWidth="2"
                strokeDasharray="8 8"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="50%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>

            {/* Steps */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {(t("how_it_works.steps", { returnObjects: true }) as any[]).map((item, index) => (
                <motion.div
                  key={index}
                  className="relative group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  {/* Card */}
                  <div className="relative h-full bg-white dark:bg-slate-950 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-8 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-2">
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

                    {/* Content */}
                    <div className="relative space-y-6 flex flex-col items-center text-center">
                      {/* Number Badge */}
                      <div className="relative">
                        <motion.div
                          className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center text-3xl font-bold shadow-lg shadow-blue-500/30"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {index + 1}
                        </motion.div>

                        {/* Animated Ring */}
                        <motion.div
                          className="absolute inset-0 rounded-2xl border-2 border-blue-500"
                          initial={{ scale: 1, opacity: 0 }}
                          whileInView={{ scale: 1.3, opacity: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: index * 0.15 + 0.5, repeat: Infinity, repeatDelay: 2 }}
                        />
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50 leading-tight">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>

                      {/* Decorative Arrow (except last item) */}
                      {index < 3 && (
                        <motion.div
                          className="hidden lg:block absolute -right-12 top-8 text-blue-500/30"
                          initial={{ x: -10, opacity: 0 }}
                          whileInView={{ x: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: index * 0.15 + 0.8 }}
                        >
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Floating Particles */}
                  <motion.div
                    className="absolute -top-2 -right-2 w-4 h-4 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.div
                    className="absolute -bottom-2 -left-2 w-3 h-3 bg-indigo-500 rounded-full opacity-0 group-hover:opacity-100"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA */}
            <motion.div
              className="mt-16 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Ready to get started? Let's make it happen!
              </p>
              <Button
                size="xl"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white border-0 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 px-8"
                href="#contact"
              >
                <span className="flex items-center gap-2">
                  Get Started Now
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="bg-white dark:bg-slate-950 py-24 lg:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600 dark:bg-blue-900/30 border-2 border-blue-700 dark:border-blue-700 text-white dark:text-blue-200 text-xs font-bold tracking-wide uppercase">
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
                    <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shadow-none border-4 border-white dark:border-slate-900">
                      {idx + 1}
                    </div>
                  </div>

                  <div className={`flex-1 text-center ${idx % 2 !== 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="inline-block px-6 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                      <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold mb-1">{t("process.timeline_label")}</p>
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
              <div key={index} className="group h-72 [perspective:1000px]">
                <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* Front Face */}
                  <div className="absolute inset-0 h-full w-full [backface-visibility:hidden]">
                    <Card className="h-full border-0 shadow-none bg-white dark:bg-slate-950 flex flex-col items-center justify-center text-center p-6">
                      <div className="text-6xl mb-6 bg-blue-50 dark:bg-blue-900/30 w-24 h-24 rounded-full flex items-center justify-center mx-auto">
                        {item.icon}
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-4">
                        Hover for details
                      </p>
                    </Card>
                  </div>

                  {/* Back Face */}
                  <div className="absolute inset-0 h-full w-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <Card className="h-full border-0 shadow-none bg-blue-600 text-white flex flex-col items-center justify-center text-center p-6">
                      <h3 className="text-xl font-bold mb-4">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-blue-50">
                        {item.desc}
                      </p>
                    </Card>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="bg-white dark:bg-slate-950 py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-50">
              {t("faq.title")}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              {t("faq.subtitle")}
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion collapseAll className="border-none">
              {(t("faq.items", { returnObjects: true }) as any[]).map((item, index) => (
                <AccordionPanel key={index}>
                  <AccordionTitle className="text-lg font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-900 focus:ring-0">
                    {item.q}
                  </AccordionTitle>
                  <AccordionContent className="bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400">
                    <p className="mb-2">
                      {item.a}
                    </p>
                  </AccordionContent>
                </AccordionPanel>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="bg-slate-50 dark:bg-slate-900 py-24 lg:py-32 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600 dark:bg-blue-900/30 border-2 border-blue-700 dark:border-blue-700 text-white dark:text-blue-200 text-xs font-bold tracking-wide uppercase">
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
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100">{t("contact.info.office")}</h4>
                    <p className="text-slate-600 dark:text-slate-400">Tanjung Priok, Jakarta Utara, Indonesia</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100">{t("contact.info.email")}</h4>
                    <p className="text-slate-600 dark:text-slate-400">semakmurindonesia@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100">{t("contact.info.phone")}</h4>
                    <p className="text-slate-600 dark:text-slate-400">+62 822-5000-67</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-none">
              {flash?.success && (
                <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-200 rounded-xl border-2 border-green-500 dark:border-green-700 shadow-sm flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span className="font-medium">{flash.success}</span>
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
                    {errors.name && <div className="text-red-600 dark:text-red-400 text-sm flex items-center gap-1.5 mt-1"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>{errors.name}</div>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{t("contact.form.email")}</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={data.email}
                      onChange={e => setData('email', e.target.value)}
                    />
                    {errors.email && <div className="text-red-600 dark:text-red-400 text-sm flex items-center gap-1.5 mt-1"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>{errors.email}</div>}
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
                  {errors.message && <div className="text-red-600 dark:text-red-400 text-sm flex items-center gap-1.5 mt-1"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>{errors.message}</div>}
                </div>
                <Button
                  type="submit"
                  size="xl"
                  className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 shadow-none"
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
          <div className="relative rounded-[3rem] overflow-hidden bg-blue-600 dark:bg-blue-900 shadow-none">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-black/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none"></div>

            <div className="grid lg:grid-cols-2 gap-12 items-center p-12 lg:p-20 relative z-10">
              <div className="space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/20 text-white text-xs font-semibold tracking-wide uppercase backdrop-blur-sm">
                  {t("newsletter.action")}
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  {t("newsletter.title")}
                </h2>
                <p className="text-blue-100 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                  {t("newsletter.subtitle")}
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-none">
                <form className="space-y-4">
                  <div>
                    <label className="sr-only">Email address</label>
                    <input
                      type="email"
                      placeholder={t("newsletter.placeholder")}
                      className="w-full px-6 py-4 rounded-xl border-0 focus:ring-2 focus:ring-white/50 bg-white/90 text-slate-900 placeholder-slate-500 shadow-inner"
                    />
                  </div>
                  <Button size="xl" className="w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white border-0 shadow-none transform transition-transform hover:-translate-y-1">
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

      {/* LATEST ARTICLES SECTION */}
      <section className="bg-slate-50 dark:bg-slate-900 py-24 lg:py-32 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-50">
                {t("latest_articles.title")}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                {t("latest_articles.subtitle")}
              </p>
            </div>
            <Button href="/articles" color="light" pill>
              {t("latest_articles.cta")}
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {articles && articles.length > 0 ? (
              articles.map((article: any, index: number) => (
                <ArticleCard key={article.id} article={article} index={index} />
              ))
            ) : (
              <div className="col-span-3 text-center py-12 bg-white dark:bg-slate-950 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
                <p className="text-slate-500 dark:text-slate-400">{t("articles.empty")}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <Footer />

      <ChatWidget />

      <YouTubeModal
        isOpen={!!activeVideoId}
        onClose={() => setActiveVideoId(null)}
        videoId={activeVideoId || ""}
      />
    </div>
  );
};

export default Landing;
