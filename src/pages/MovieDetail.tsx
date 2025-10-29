import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getMovieDetail } from "../services/tmdb";

type Credit = { job?: string; name: string };
type Cast = { name: string };
type Detail = {
  id: number;
  title: string;
  overview?: string;
  release_date?: string;
  poster_path: string | null;
  credits?: { crew?: Credit[]; cast?: Cast[] };
};

const image_base_url = "https://image.tmdb.org/t/p/w500";

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<Detail | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getMovieDetail(id!);
        setMovie(data as Detail);
      } catch (e: any) {
        setError(
          e?.response?.data?.status_message || e?.message || "Failed to fetch movie detail."
        );
      }
    })();
  }, [id]);

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
        <div className="max-w-3xl w-full bg-white p-6 rounded-xl shadow-md text-center">
          <button onClick={() => navigate(-1)} className="text-blue-600 mb-4">← Back</button>
          <div className="text-red-600 font-semibold">{error}</div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-gray-500 text-lg">Loading…</div>
      </div>
    );
  }

  const poster = `${image_base_url}${movie.poster_path}`;
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : "-";
  const director = movie.credits?.crew?.find((c) => c.job === "Director")?.name ?? "-";
  const mainCast = (movie.credits?.cast ?? []).slice(0, 5).map((c) => c.name).join(", ");

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <button onClick={() => navigate(-1)} className="text-blue-600 mb-4">← Back</button>
        <div className="flex flex-col md:flex-row gap-6">
          <img src={poster} alt={movie.title} className="rounded-xl w-60 md:w-72 shadow-md self-center md:self-start"/>
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-2">{movie.title}</h2>
            <p className="italic text-gray-500 mb-4">{year}</p>
            {movie.overview && (<p className="text-gray-700 mb-6 leading-relaxed">{movie.overview}</p>)}
            <p className="text-gray-800 mb-1">
              <span className="font-semibold">Director:</span> {director}
            </p>
            <p className="text-gray-800">
              <span className="font-semibold">Main Cast:</span> {mainCast}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
