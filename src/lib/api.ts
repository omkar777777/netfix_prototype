export interface Movie {
    id: number;
    name: string;
    logo: string;
    thumbnail: string;
    status: string;
    streamUrl: string;
}

// Use 127.0.0.1 instead of localhost for better fetch compatibility on Node / Browser cross-origin
const API_BASE_URL = 'http://127.0.0.1:3001';

export async function fetchMovies(): Promise<Movie[]> {
    try {
        const res = await fetch(`${API_BASE_URL}/movies`);
        if (!res.ok) throw new Error('Failed to fetch movies');
        return res.json();
    } catch (error) {
        console.error("Error fetching movies:", error);
        return [];
    }
}

export async function playMovie(id: number): Promise<void> {
    try {
        await fetch(`${API_BASE_URL}/play/${id}`, { method: 'POST' });
    } catch (error) {
        console.error("Error playing movie:", error);
    }
}
