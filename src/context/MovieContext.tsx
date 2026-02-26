"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Movie } from '@/lib/api';

interface MovieContextType {
    hoveredMovieId: number | null;
    setHoveredMovieId: (id: number | null) => void;
    playingMovie: Movie | null;
    setPlayingMovie: (movie: Movie | null) => void;
}

const MovieContext = createContext<MovieContextType | undefined>(undefined);

export function MovieProvider({ children }: { children: ReactNode }) {
    const [hoveredMovieId, setHoveredMovieId] = useState<number | null>(null);
    const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);

    return (
        <MovieContext.Provider value={{ hoveredMovieId, setHoveredMovieId, playingMovie, setPlayingMovie }}>
            {children}
        </MovieContext.Provider>
    );
}

export function useMovieContext() {
    const context = useContext(MovieContext);
    if (context === undefined) {
        throw new Error('useMovieContext must be used within a MovieProvider');
    }
    return context;
}
