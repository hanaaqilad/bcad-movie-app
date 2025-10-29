import { Link } from "react-router-dom";

export type Movie = {
  id: number;
  title: string;
  release_date?: string;
  poster_path: string | null;
};

const image_base_url = "https://image.tmdb.org/t/p/w500";

export default function MovieCard({ movie }: { movie: Movie }) {
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : "-";
  const poster = `${image_base_url}${movie.poster_path}`;

  return (
    <Link to={`/movie/${movie.id}`} className="bg-white rounded-xl shadow hover:shadow-lg transition block overflow-hidden">
      <img src={poster} alt={movie.title} className="w-full h-72 object-cover" />
      <div className="p-3">
        <h3 className="font-semibold line-clamp-1">{movie.title}</h3>
        <p className="text-sm text-gray-500">{year}</p>
      </div>
    </Link>
  );
}

