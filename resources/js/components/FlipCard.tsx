import React, { useState } from 'react';
import { Card } from 'flowbite-react';

interface FlipCardProps {
    title: string;
    desc: string;
    hoverText: string;
    icon?: string;
}

const FlipCard: React.FC<FlipCardProps> = ({ title, desc, hoverText, icon }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    return (
        <div className="group h-72 [perspective:1000px] cursor-pointer" onClick={handleFlip}>
            <div className={`relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
                {/* Front Face */}
                <div className="absolute inset-0 h-full w-full [backface-visibility:hidden]">
                    <Card className="h-full border-0 shadow-none bg-white dark:bg-slate-950 flex flex-col items-center justify-center text-center p-6">
                        <div className="mb-6 bg-blue-50 dark:bg-blue-900/30 w-24 h-24 rounded-full flex items-center justify-center mx-auto p-4">
                            <img src={icon || "/images/semakmur/maskot_sima/sima-senang.png"} alt="Mascot" className="w-full h-full object-contain" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                            {title}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-4">
                            {hoverText}
                        </p>
                    </Card>
                </div>

                {/* Back Face */}
                <div className="absolute inset-0 h-full w-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <Card className="h-full border-0 shadow-none bg-blue-600 text-white flex flex-col items-center justify-center text-center p-6">
                        <h3 className="text-xl font-bold mb-4">
                            {title}
                        </h3>
                        <p className="text-sm leading-relaxed text-blue-50">
                            {desc}
                        </p>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default FlipCard;
