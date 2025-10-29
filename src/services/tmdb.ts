import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string | undefined;

export const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: { accept: "application/json" },
  params: { api_key: API_KEY },
});

export type Category = "now_playing" | "popular" | "top_rated" | "upcoming";

export const getMoviesByCategory = async (category: Category, page = 1, language = "en-US") => {
  const { data } = await api.get(`/movie/${category}`, { params: { language, page },});
  return data as {
    page: number;
    results: Array<{ id: number; title: string; release_date?: string }>;
    total_pages: number;
    total_results: number;
  };
};

export const searchMovies = async (query: string, page = 1, language = "en-US") => {
  const { data } = await api.get("/search/movie", { params: { query, include_adult: false, language, page },});
  return data;
};

export const getMovieDetail = async (id: number | string, language = "en-US") => {
  const { data } = await api.get(`/movie/${id}`, { params: { language, append_to_response: "credits" },});
  return data;
};

export default api;
