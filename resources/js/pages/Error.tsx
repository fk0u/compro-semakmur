import React from "react";
import { Head } from "@inertiajs/react";
import { useTranslation } from "react-i18next";
import { Button } from "flowbite-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface ErrorProps {
    status: number;
}

const Error: React.FC<ErrorProps> = ({ status }) => {
    const { t } = useTranslation();

    const title = t(`error.title.${status}`) || t("error.title.500");
    const description = t(`error.desc.${status}`) || t("error.desc.500");

    let mascotImage = "/images/semakmur/maskot_sima/pose-bingung.png";
    if (status === 500) {
        mascotImage = "/images/semakmur/maskot_sima/pose-sedih.png";
    } else if (status === 403) {
        mascotImage = "/images/semakmur/maskot_sima/pose-bingung.png";
    }

    // Theme state (simplified for Error page, defaulting to light or system)
    // Ideally we should share theme state context, but for now we'll just render it.
    // To keep it simple and consistent with other pages, we can just omit the theme toggle logic here
    // or duplicate it. Let's duplicate the basic theme logic to ensure Navbar works.
    const [theme, setTheme] = React.useState<"light" | "dark">(() => {
        if (typeof window !== "undefined") {
            return localStorage.getItem("theme") as "light" | "dark" || "light";
        }
        return "light";
    });

    React.useEffect(() => {
        if (theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors font-sans">
            <Head title={`${status} - ${title}`} />

            <Navbar theme={theme} toggleTheme={toggleTheme} />

            <main className="flex-grow flex items-center justify-center py-20 px-4">
                <div className="text-center max-w-lg mx-auto space-y-8">
                    <div className="relative inline-block">
                        <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-3xl"></div>
                        <img
                            src={mascotImage}
                            alt="Error Mascot"
                            className="relative z-10 w-64 h-auto mx-auto drop-shadow-2xl animate-bounce-slow"
                        />
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-6xl font-extrabold text-blue-600 dark:text-blue-400">{status}</h1>
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">{title}</h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                            {description}
                        </p>
                    </div>

                    <Button
                        href="/"
                        size="xl"
                        className="rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30 px-8 mx-auto"
                    >
                        {t("error.cta")}
                    </Button>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Error;
