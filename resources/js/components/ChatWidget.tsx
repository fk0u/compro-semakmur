import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

interface Message {
    id: string;
    text: string;
    sender: "user" | "bot";
    timestamp: Date;
}

const AGENT_ENDPOINT = "https://wwhqvvpq2j7z2ujex4g4xb3q.agents.do-ai.run";
const AGENT_ACCESS_KEY = "HtHefy0bSw-xxSJ2_tv3VyD83F2VrLam";

// Simple markdown renderer
const renderMarkdown = (text: string) => {
    let html = text;

    // Code blocks
    html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="bg-slate-100 dark:bg-slate-700 p-2 rounded text-xs font-mono overflow-x-auto my-2"><code>$2</code></pre>');

    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code class="bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded text-xs font-mono">$1</code>');

    // Bold
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold">$1</strong>');
    html = html.replace(/__([^_]+)__/g, '<strong class="font-bold">$1</strong>');

    // Italic
    html = html.replace(/\*([^*]+)\*/g, '<em class="italic">$1</em>');
    html = html.replace(/_([^_]+)_/g, '<em class="italic">$1</em>');

    // Links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 underline hover:text-blue-700">$1</a>');

    // Headings
    html = html.replace(/^### (.+)$/gm, '<h3 class="text-sm font-bold mb-1 mt-2">$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h2 class="text-base font-bold mb-2 mt-3">$1</h2>');
    html = html.replace(/^# (.+)$/gm, '<h1 class="text-lg font-bold mb-2 mt-3">$1</h1>');

    // Lists
    html = html.replace(/^\* (.+)$/gm, '<li class="ml-4">$1</li>');
    html = html.replace(/^- (.+)$/gm, '<li class="ml-4">$1</li>');
    html = html.replace(/^(\d+)\. (.+)$/gm, '<li class="ml-4">$2</li>');

    // Wrap lists
    html = html.replace(/(<li class="ml-4">.*<\/li>)/s, '<ul class="list-disc list-inside mb-2 space-y-1">$1</ul>');

    // Line breaks
    html = html.replace(/\n\n/g, '<br/><br/>');
    html = html.replace(/\n/g, '<br/>');

    return html;
};

const ChatWidget = () => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [activeMode, setActiveMode] = useState<"menu" | "chat">("menu");
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [messageIndex, setMessageIndex] = useState(0);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const messagesArray = t("fab.messages", { returnObjects: true }) as string[];

    // Rotating messages
    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex((prev) => (prev + 1) % messagesArray.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [messagesArray.length]);

    // Initial greeting
    useEffect(() => {
        if (activeMode === "chat" && messages.length === 0) {
            setIsTyping(true);
            setTimeout(() => {
                setMessages([
                    {
                        id: "1",
                        text: t("fab.greeting"),
                        sender: "bot",
                        timestamp: new Date(),
                    },
                ]);
                setIsTyping(false);
            }, 1000);
        }
    }, [activeMode, messages.length, t]);

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    const handleSendMessage = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!inputValue.trim()) return;

        const newUserMsg: Message = {
            id: Date.now().toString(),
            text: inputValue,
            sender: "user",
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, newUserMsg]);
        const userQuestion = inputValue;
        setInputValue("");
        setIsTyping(true);

        try {
            // Call DigitalOcean AI Agent API
            const response = await fetch(`${AGENT_ENDPOINT}/api/v1/chat/completions`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${AGENT_ACCESS_KEY}`,
                },
                body: JSON.stringify({
                    messages: [
                        {
                            role: "user",
                            content: userQuestion,
                        },
                    ],
                    stream: false,
                    include_functions_info: false,
                    include_retrieval_info: false,
                    include_guardrails_info: false,
                }),
            });

            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }

            const data = await response.json();
            const botResponse = data.choices?.[0]?.message?.content || t("fab.error_api");

            const newBotMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: botResponse,
                sender: "bot",
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, newBotMsg]);
        } catch (error) {
            console.error("AI API Error:", error);
            const errorMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: t("fab.error_generic"),
                sender: "bot",
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMsg]);
        } finally {
            setIsTyping(false);
        }
    };

    const toggleOpen = () => {
        setIsOpen(!isOpen);
        if (!isOpen) setActiveMode("menu");
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 font-sans">
            <AnimatePresence mode="wait">
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 w-[350px] max-w-[calc(100vw-3rem)] overflow-hidden flex flex-col"
                        style={{ maxHeight: "600px", height: activeMode === "chat" ? "500px" : "auto" }}
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-br from-[#2383F4] to-[#42D0A3] p-4 flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-10 h-10 rounded-full bg-white/10 p-0.5 border border-white/20">
                                        <img src="/images/semakmur/maskot_sima/pose-admin.png" alt="SIMA" className="w-full h-full object-cover rounded-full" />
                                    </div>
                                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-blue-700 rounded-full"></span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-white text-sm">SIMA Assistant</h4>
                                    <p className="text-xs text-blue-100 opacity-90">{t("fab.status")}</p>
                                </div>
                            </div>
                            {activeMode === "chat" && (
                                <button
                                    onClick={() => setActiveMode("menu")}
                                    className="text-white/80 hover:text-white transition-colors"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-hidden flex flex-col bg-slate-50 dark:bg-slate-900 relative">
                            {activeMode === "menu" ? (
                                <div className="p-6 space-y-6">
                                    <div className="text-center space-y-2">
                                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg">
                                            {t("fab.greeting")}
                                        </h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            {t("fab.choose_method")}
                                        </p>
                                    </div>

                                    <div className="space-y-3">
                                        <button
                                            onClick={() => setActiveMode("chat")}
                                            className="w-full flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-md transition-all group text-left"
                                        >
                                            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-900 dark:text-slate-100">{t("fab.cta_sima")}</div>
                                                <div className="text-xs text-slate-500 dark:text-slate-400">{t("fab.chat_ai")}</div>
                                            </div>
                                            <svg className="w-5 h-5 text-slate-300 group-hover:text-blue-500 ml-auto transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                        </button>

                                        <a
                                            href="https://wa.me/62822500067"
                                            target="_blank"
                                            rel="noreferrer"
                                            className="w-full flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-green-500 dark:hover:border-green-500 hover:shadow-md transition-all group text-left"
                                        >
                                            <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform">
                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg>
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-900 dark:text-slate-100">{t("fab.cta")}</div>
                                                <div className="text-xs text-slate-500 dark:text-slate-400">{t("fab.contact_team")}</div>
                                            </div>
                                            <svg className="w-5 h-5 text-slate-300 group-hover:text-green-500 ml-auto transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                        </a>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    {/* Chat Messages */}
                                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                        {messages.map((msg) => (
                                            <div
                                                key={msg.id}
                                                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                                            >
                                                <div
                                                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === "user"
                                                        ? "bg-gradient-to-br from-[#2383F4] to-[#42D0A3] text-white rounded-tr-none shadow-md shadow-blue-500/20"
                                                        : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-tl-none shadow-sm"
                                                        }`}
                                                >
                                                    {msg.sender === "bot" ? (
                                                        <div
                                                            className="prose-invert prose-sm dark:prose-invert max-w-none"
                                                            dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.text) }}
                                                        />
                                                    ) : (
                                                        msg.text
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                        {isTyping && (
                                            <div className="flex justify-start">
                                                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                                                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                                                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                                                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                                                </div>
                                            </div>
                                        )}
                                        <div ref={messagesEndRef} />
                                    </div>

                                    {/* Input Area */}
                                    <form onSubmit={handleSendMessage} className="p-3 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 shrink-0">
                                        <div className="relative">
                                            <input
                                                type="text"
                                                value={inputValue}
                                                onChange={(e) => setInputValue(e.target.value)}
                                                placeholder={t("fab.placeholder")}
                                                className="w-full pl-4 pr-12 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border-0 focus:ring-2 focus:ring-blue-500 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                                            />
                                            <button
                                                type="submit"
                                                disabled={!inputValue.trim() || isTyping}
                                                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-gradient-to-br from-[#2383F4] to-[#42D0A3] text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                            </button>
                                        </div>
                                    </form>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Rotating Message Bubble */}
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
                            {messagesArray[messageIndex]}
                        </motion.div>
                    )}
                </AnimatePresence>

                <button
                    onClick={toggleOpen}
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-[#2383F4] to-[#42D0A3] text-white shadow-lg hover:shadow-xl hover:shadow-[#2383F4]/30 flex items-center justify-center transition-all hover:scale-110 active:scale-95 overflow-hidden p-0.5 border-2 border-white dark:border-slate-800"
                >
                    {isOpen ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    ) : (
                        <img src="/images/semakmur/maskot_sima/pose-admin.png" alt="Chat" className="w-full h-full object-cover rounded-full" />
                    )}
                </button>
            </div>
        </div>
    );
};

export default ChatWidget;
