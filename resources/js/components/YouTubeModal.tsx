import React from 'react';
import { Modal } from 'flowbite-react';

interface YouTubeModalProps {
    isOpen: boolean;
    onClose: () => void;
    videoId: string;
}

const YouTubeModal: React.FC<YouTubeModalProps> = ({ isOpen, onClose, videoId }) => {
    return (
        <Modal show={isOpen} onClose={onClose} size="4xl" popup dismissible className="backdrop-blur-sm bg-black/50">
            <Modal.Header className="bg-transparent border-0 absolute top-0 right-0 z-50 p-4" />
            <Modal.Body className="p-0 bg-black rounded-lg overflow-hidden aspect-video">
                {isOpen && videoId && (
                    <iframe
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                )}
            </Modal.Body>
        </Modal>
    );
};

export default YouTubeModal;
