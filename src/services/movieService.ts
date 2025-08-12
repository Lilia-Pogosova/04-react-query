import axios from 'axios';
import type { Movie } from '../types/movie';


const BASE_URL = 'https://api.themoviedb.org/3/search/movie';

interface FetchMoviesParams {
    query: string;
    page?: number;
}

export default interface TMDBResponse {
    results: Movie[];
    page: number;
    total_pages: number;
    total_results: number;
}


export const fetchMovies = async ({ query, page }: FetchMoviesParams): Promise<TMDBResponse> => {
    const token = import.meta.env.VITE_TMDB_TOKEN;

    const config = {
        params: { query, page },
        headers: { Authorization: `Bearer ${token}` },
    };

    const response = await axios.get<TMDBResponse>(BASE_URL, config);

    return response.data;
};
