"use client";

import React, { useEffect, useState, useRef } from 'react';
import { useMovieContext } from '@/context/MovieContext';
import { playMovie } from '@/lib/api';

export default function FullscreenPlayer() {
    const { playingMovie, setPlayingMovie, setHoveredMovieId } = useMovieContext();
    const [showBackButton, setShowBackButton] = useState(true);
    const mouseMoveTimerRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (playingMovie) {
            // Notify backend of play
            playMovie(playingMovie.id).catch(console.error);

            const handleMouseMove = () => {
                setShowBackButton(true);
                if (mouseMoveTimerRef.current) clearTimeout(mouseMoveTimerRef.current);
                mouseMoveTimerRef.current = setTimeout(() => {
                    setShowBackButton(false);
                }, 2500);
            };

            // Initial timer
            handleMouseMove();

            window.addEventListener('mousemove', handleMouseMove);
            return () => {
                window.removeEventListener('mousemove', handleMouseMove);
                if (mouseMoveTimerRef.current) clearTimeout(mouseMoveTimerRef.current);
            };
        }
    }, [playingMovie]);

    if (!playingMovie) return null;

    const handleBack = () => {
        setPlayingMovie(null);
        setHoveredMovieId(null);
    };

    return (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
            {/* Back Button Overlay */}
            <div
                className={`absolute top-0 left-0 w-full p-6 z-50 transition-opacity duration-300 flex items-center gap-4 bg-gradient-to-b from-black/80 to-transparent
          ${showBackButton ? 'opacity-100' : 'opacity-0'}`}
            >
                <button
                    onClick={handleBack}
                    className="text-white hover:text-gray-300 focus:outline-none transition-colors"
                    title="Back to Browse"
                >
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                </button>
                <h2 className="text-white text-2xl font-bold">{playingMovie.name}</h2>
            </div>

            {/* Main Video Player */}
            <video
                src={playingMovie.streamUrl}
                className="w-full h-full object-contain"
                autoPlay
                controls
                playsInline
            />
        </div>
    );
}
