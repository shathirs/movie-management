
import { Link } from "react-router-dom";
import { Star, Heart, Clock, Trash2 } from "lucide-react";

function MovieCard({ movie, onDelete, onToggleFavorite }) {
    return (
        <div className="overflow-hidden rounded-xl border border-gray-700 bg-[#243044] transition hover:-translate-y-1 hover:border-red-500">

            <div className="relative h-72 bg-gray-800">

                {movie.posterUrl ? (
                    <img
                        src={movie.posterUrl}
                        alt={movie.title}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-gray-500">
                        No Poster Available
                    </div>
                )}

                <button
                    onClick={() => onToggleFavorite(movie)}
                    title={movie.isFavorite ? "Remove from favorites" : "Add to favorites"}
                    className="absolute right-3 top-3 rounded-full bg-black/70 p-2 hover:bg-black"
                >
                    <Heart
                        size={19}
                        className={
                            movie.isFavorite
                                ? "fill-red-500 text-red-500"
                                : "text-white"
                        }
                    />
                </button>

            </div>

            <div className="space-y-3 p-4">

                <div>
                    <h3 className="truncate text-lg font-semibold">
                        {movie.title}
                    </h3>

                    <p className="text-sm text-gray-400">
                        {movie.genre} • {movie.releaseYear}
                    </p>
                </div>

                <div className="flex items-center justify-between">

                    <span className="rounded-full bg-gray-700 px-3 py-1 text-xs">
                        {movie.status}
                    </span>

                    {movie.rating != null && (
                        <span className="flex items-center gap-1 text-sm text-yellow-400">
                            <Star size={15} className="fill-yellow-400" />
                            {movie.rating}/10
                        </span>
                    )}

                </div>

                <div className="flex items-center justify-between">

                    <span className="flex items-center gap-1 text-sm text-gray-400">
                        <Clock size={15} />
                        {movie.duration} min
                    </span>

                    <Link
                        to={`/movies/${movie.id}`}
                        className="text-sm font-medium text-red-500 hover:text-red-400"
                    >
                        View Details
                    </Link>

                </div>

                <button
                    onClick={() => onDelete(movie)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-500/30 py-2 text-sm text-red-400 hover:bg-red-500/10"
                >
                    <Trash2 size={16} />
                    Delete Movie
                </button>

            </div>
        </div>
    );
}

export default MovieCard;
