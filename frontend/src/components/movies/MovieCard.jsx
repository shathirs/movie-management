import { useState } from "react";
import { Link } from "react-router-dom";

import {
    Heart,
    Trash2,
    Star,
    Clock,
    Calendar
} from "lucide-react";

function MovieCard({ movie, onDelete, onToggleFavorite }) {
    const [imageError, setImageError] = useState(false);

    return (
        <div className="group overflow-hidden rounded-xl border border-gray-700 bg-[#243044] transition duration-300 hover:-translate-y-1 hover:border-red-500">

            {/* Movie poster */}
            <div className="relative h-64 overflow-hidden bg-[#101827]">

                {movie.posterUrl && !imageError ? (
                    <img
                        src={movie.posterUrl}
                        alt={`${movie.title} poster`}
                        onError={() => setImageError(true)}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3 text-gray-500">
                        <span className="text-5xl">🎬</span>
                        <span className="text-sm">No poster available</span>
                    </div>
                )}

                {/* Status */}
                <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
                    movie.status === "WATCHED"
                        ? "bg-green-600 text-white"
                        : movie.status === "WATCHING"
                            ? "bg-blue-600 text-white"
                            : "bg-yellow-500 text-black"
                }`}>
                    {movie.status}
                </span>

                {/* Favorite button */}
                <button
                    type="button"
                    onClick={() => onToggleFavorite?.(movie)}
                    aria-label={movie.isFavorite ? "Remove from favorites" : "Add to favorites"}
                    className="absolute right-3 top-3 rounded-full bg-black/70 p-2 text-white transition hover:bg-red-600"
                >
                    <Heart
                        size={19}
                        fill={movie.isFavorite ? "#E50914" : "none"}
                        color={movie.isFavorite ? "#E50914" : "white"}
                    />
                </button>

            </div>

            {/* Movie information */}
            <div className="space-y-4 p-4">

                <div>
                    <Link
                        to={`/movies/${movie.id}`}
                        className="line-clamp-1 text-lg font-bold text-white hover:text-red-400"
                    >
                        {movie.title}
                    </Link>

                    <p className="mt-1 text-sm text-gray-400">
                        {movie.releaseYear} • {movie.genre}
                    </p>
                </div>

                {/* Movie details */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">

                    <span className="flex items-center gap-1">
                        <Clock size={15} />
                        {movie.duration} min
                    </span>

                    {movie.rating !== undefined &&
                        movie.rating !== null &&
                        movie.rating !== "" && (
                            <span className="flex items-center gap-1 text-yellow-400">
                                <Star size={15} fill="currentColor" />
                                {movie.rating}/10
                            </span>
                        )}

                </div>

                {movie.watchedDate && (
                    <p className="flex items-center gap-2 text-xs text-gray-500">
                        <Calendar size={14} />
                        Watched: {new Date(movie.watchedDate).toLocaleDateString()}
                    </p>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2 border-t border-gray-700 pt-3">

                    <Link
                        to={`/movies/${movie.id}`}
                        className="flex-1 rounded-lg bg-gray-700 px-3 py-2 text-center text-sm font-medium text-white transition hover:bg-gray-600"
                    >
                        View Details
                    </Link>

                    <button
                        type="button"
                        onClick={() => onDelete?.(movie)}
                        aria-label={`Delete ${movie.title}`}
                        className="rounded-lg bg-red-600/20 p-2 text-red-400 transition hover:bg-red-600 hover:text-white"
                    >
                        <Trash2 size={18} />
                    </button>

                </div>

            </div>

        </div>
    );
}

export default MovieCard;
