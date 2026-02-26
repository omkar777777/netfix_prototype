"use client";

import React, { useEffect, useState } from 'react';
import { fetchMovies, Movie } from '@/lib/api';
import MovieCard from '@/components/MovieCard';
import { useMovieContext } from '@/context/MovieContext';

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const { setPlayingMovie, playingMovie } = useMovieContext();

  useEffect(() => {
    async function getMovies() {
      try {
        const data = await fetchMovies();
        setMovies(data);
      } catch (error) {
        console.error("Error loading movies:", error);
      } finally {
        setLoading(false);
      }
    }
    getMovies();
  }, []);

  // Hide the main grid when a movie is playing full screen
  if (playingMovie) {
    return null;
  }

  return (
    <main className="min-h-screen p-8 md:p-16">
      <header className="mb-10 flex items-center justify-between">
        <h1 className="text-4xl font-extrabold text-red-600 tracking-wider">NETFLIX</h1>
      </header>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-12">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onPlay={(selectedMovie) => setPlayingMovie(selectedMovie)}
            />
          ))}
        </div>
      )}
    </main>
  );
}
