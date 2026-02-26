"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Movie } from '@/lib/api';
import { useMovieContext } from '@/context/MovieContext';

interface MovieCardProps {
    movie: Movie;
    onPlay: (movie: Movie) => void;
}

export default function MovieCard({ movie, onPlay }: MovieCardProps) {
    const { hoveredMovieId, setHoveredMovieId } = useMovieContext();
    const [isHoveredLocal, setIsHoveredLocal] = useState(false);
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    const isPlayingPreview = hoveredMovieId === movie.id;

    const handleMouseEnter = () => {
        setIsHoveredLocal(true);
        // Add a slight delay before setting global hover state to prevent rapid triggering
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = setTimeout(() => {
            setHoveredMovieId(movie.id);
        }, 400); // 400ms delay like Netflix
    };

    const handleMouseLeave = () => {
        setIsHoveredLocal(false);
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        if (hoveredMovieId === movie.id) {
            setHoveredMovieId(null);
        }
    };

    useEffect(() => {
        if (isPlayingPreview && videoRef.current) {
            videoRef.current.play().catch(e => console.log("Auto-play failed:", e));
        } else if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    }, [isPlayingPreview]);

    return (
        <div
            className={`relative w-full aspect-video rounded-md overflow-hidden cursor-pointer transition-transform duration-300 ease-out shadow-lg
        ${isHoveredLocal ? 'scale-110 z-10 shadow-2xl ring-2 ring-gray-400' : 'scale-100 z-0'}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={() => onPlay(movie)}
        >
            {/* Thumbnail */}
            <img
                src={movie.thumbnail}
                alt={movie.name}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300
          ${isPlayingPreview ? 'opacity-0' : 'opacity-100'}`}
            />

            {/* Video Preview */}
            <video
                ref={videoRef}
                src={movie.streamUrl}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500
          ${isPlayingPreview ? 'opacity-100' : 'opacity-0'}`}
                muted
                loop
                playsInline
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

            {/* Movie Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4 pointer-events-none">
                <h3 className="text-white font-bold text-lg leading-tight mb-1">{movie.name}</h3>
                <p className="text-gray-300 text-xs truncate">Click to play</p>
            </div>
        </div>
    );
}
