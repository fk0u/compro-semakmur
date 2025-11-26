import React from "react";
import { motion } from "framer-motion";

const RocketAnimation = () => {
    return (
        <div className="relative w-full h-full pointer-events-none overflow-hidden absolute inset-0">
            <motion.div
                className="absolute left-10 bottom-[-100px] md:left-20 opacity-20 md:opacity-100"
                initial={{ y: 100, x: -50, rotate: 45 }}
                animate={{
                    y: [-100, -800],
                    x: [-50, 100],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 1
                }}
            >
                <svg width="100" height="100" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-24 h-24 md:w-32 md:h-32 drop-shadow-lg transform rotate-45">
                    <path d="M256 16C256 16 268.3 96.8 288.4 129.1C308.5 161.4 360 200 360 200C360 200 424 216 440 232C456 248 448 280 448 280L368 256L368 416L288 368L256 496L224 368L144 416L144 256L64 280C64 280 56 248 72 232C88 216 152 200 152 200C152 200 203.5 161.4 223.6 129.1C243.7 96.8 256 16 256 16Z" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="8" strokeLinejoin="round" />
                    <path d="M256 16C256 16 268.3 96.8 288.4 129.1C308.5 161.4 360 200 360 200C360 200 424 216 440 232C456 248 448 280 448 280L368 256L368 416L288 368L256 496L224 368L144 416L144 256L64 280C64 280 56 248 72 232C88 216 152 200 152 200C152 200 203.5 161.4 223.6 129.1C243.7 96.8 256 16 256 16Z" fill="url(#paint0_linear)" fillOpacity="0.2" />
                    <path d="M256 496L224 368L288 368L256 496Z" fill="#F97316" />
                    <defs>
                        <linearGradient id="paint0_linear" x1="256" y1="16" x2="256" y2="496" gradientUnits="userSpaceOnUse">
                            <stop stopColor="white" />
                            <stop offset="1" stopColor="#94A3B8" />
                        </linearGradient>
                    </defs>
                </svg>

                {/* Thrust Flame */}
                <motion.div
                    className="absolute top-[70%] left-[35%] w-8 h-16 bg-orange-500 rounded-full blur-md"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.8, 1, 0.8],
                    }}
                    transition={{
                        duration: 0.2,
                        repeat: Infinity,
                        repeatType: "reverse",
                    }}
                />
            </motion.div>

            {/* Second Rocket (Smaller, faster) */}
            <motion.div
                className="absolute right-10 bottom-[-100px] opacity-10 md:opacity-40"
                initial={{ y: 0, x: 0, rotate: -15 }}
                animate={{
                    y: [-50, -900],
                    x: [0, -150],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 3
                }}
            >
                <svg width="60" height="60" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md transform -rotate-12">
                    <path d="M256 16C256 16 268.3 96.8 288.4 129.1C308.5 161.4 360 200 360 200C360 200 424 216 440 232C456 248 448 280 448 280L368 256L368 416L288 368L256 496L224 368L144 416L144 256L64 280C64 280 56 248 72 232C88 216 152 200 152 200C152 200 203.5 161.4 223.6 129.1C243.7 96.8 256 16 256 16Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="8" strokeLinejoin="round" />
                    <path d="M256 496L224 368L288 368L256 496Z" fill="#F97316" />
                </svg>
            </motion.div>
        </div>
    );
};

export default RocketAnimation;
