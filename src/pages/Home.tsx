import { useEffect, useState } from "react";
import MovieCard, { type Movie } from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import { getMoviesByCategory, searchMovies, type Category } from "../services/tmdb";

export default function Home() {
  const [category, setCategory] = useState<Category>("popular");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const isSearching = query.trim().length >= 2;

  useEffect(() => {
    setMovies([]); setPage(1); setHasMore(true); setError(null);
  }, [category, isSearching, query]);

  useEffect(() => {
    const load = async () => {
      if (loading || !hasMore) return;
      setLoading(true);
      try {
        const data = isSearching
          ? await searchMovies(query, page)
          : await getMoviesByCategory(category, page);
        setMovies(prev => [...prev, ...(data.results as Movie[])]);
        setHasMore(page < data.total_pages);
      } catch (e: any) {
        setError(e?.response?.data?.status_message || e?.message || "Failed to fetch.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [category, isSearching, query, page]);

  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 120;
      if (nearBottom && !loading && hasMore) 
        setPage(p => p + 1);
    };
    window.addEventListener("scroll", onScroll);
    return () => 
        window.removeEventListener("scroll", onScroll);
  }, [loading, hasMore]);

  const tabs: Category[] = ["popular", "now_playing", "top_rated", "upcoming"];

  return (
    <div className="min-h-screen bg-white">
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
          <h1 className="shrink-0 font-bold text-lg sm:text-xl">🎬 Movie Radar Website</h1>
            <div className="flex-1 overflow-x-auto">
                <div className="flex items-center gap-2 whitespace-nowrap">
                    {tabs.map((c) => {
                        const active = category === c;
                        return (
                            <button
                                key={c}
                                onClick={() => !isSearching && setCategory(c)}
                                disabled={isSearching}
                                className={`px-3 py-2 rounded-lg border text-sm capitalize transition-colors duration-150
                                    ${active
                                    ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
                                    : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-blue-50 hover:text-blue-600"}
                                    ${isSearching ? "opacity-50 cursor-not-allowed" : ""}`}
                                title={isSearching ? "Disabled while searching" : c.replace("_"," ")}
                                >
                                {c.replace("_", " ")}
                            </button>
                        );
                    })}
                </div>
            </div>
            <div className="ml-auto w-[220px]">
                <SearchBar value={query} onChange={setQuery}/>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-24">
        {error && ( 
            <div className="mb-4 p-3 rounded bg-red-50 text-red-700 border border-red-200">
                <b>Error:</b> {error}
            </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
          {movies.map((m) => <MovieCard key={m.id} movie={m} />)}
        </div>

        <div className="text-center py-6">
            {loading && <span className="text-gray-500">Loading…</span>}
            {!loading && !hasMore && movies.length > 0 && (
                <span className="text-gray-400 text-sm">End of list</span>
            )}
            {!loading && movies.length === 0 && !error && (
                <span className="text-gray-400 text-sm">{isSearching ? "No results matched." : "No movies."}</span>
            )}
        </div>
      </div>
      
    </div>
  );
}
