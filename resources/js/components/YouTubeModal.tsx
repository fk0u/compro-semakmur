import React from 'react';
import { Modal } from 'flowbite-react';

interface YouTubeModalProps {
    isOpen: boolean;
    onClose: () => void;
    videoId: string;
}

const YouTubeModal: React.FC<YouTubeModalProps> = ({ isOpen, onClose, videoId }) => {
    const ModalBody = (Modal as any).Body;

    return (
        <Modal show={isOpen} onClose={onClose} size="4xl" popup dismissible className="backdrop-blur-sm bg-black/50">
            <div className="bg-transparent border-0 absolute top-0 right-0 z-50 p-4" onClick={onClose}>
                <button className="text-white hover:text-gray-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
            <ModalBody className="p-0 bg-black rounded-lg overflow-hidden aspect-video">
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
            </ModalBody>
        </Modal>
    );
};

export default YouTubeModal;
