import React from 'react';
import { motion } from 'framer-motion';

interface VideoCardProps {
    videoId: string;
    title: string;
    thumbnail?: string;
    onPlay?: (videoId: string) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ videoId, title, thumbnail, onPlay }) => {
    const thumbnailUrl = thumbnail || `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;

    const handleClick = (e: React.MouseEvent) => {
        if (onPlay) {
            e.preventDefault();
            onPlay(videoId);
        }
    };

    return (
        <motion.a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            className="group relative block rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 aspect-video cursor-pointer"
            whileHover={{ scale: 1.02 }}
        >
            <img
                src={thumbnailUrl}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                    </svg>
                </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-white font-semibold text-sm md:text-base line-clamp-2 group-hover:text-blue-400 transition-colors">
                    {title}
                </h3>
            </div>
        </motion.a>
    );
};

export default VideoCard;
