import { Link } from "react-router-dom";
import { Star, Heart, Clock } from "lucide-react";

function MovieCard({ movie }) {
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

                {movie.isFavorite && (
                    <div className="absolute right-3 top-3 rounded-full bg-black/70 p-2">
                        <Heart size={18} className="fill-red-500 text-red-500" />
                    </div>
                )}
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

                    {movie.rating !== undefined &&
                        movie.rating !== null && (
                            <span className="flex items-center gap-1 text-sm text-yellow-400">
                                <Star size={15} className="fill-yellow-400" />
                                {movie.rating}/10
                            </span>
                        )}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                        <Clock size={15} />
                        {movie.duration} min
                    </span>

                    <Link
                        to={`/movies/${movie.id}`}
                        className="font-medium text-red-500 hover:text-red-400"
                    >
                        View Details
                    </Link>
                </div>

            </div>
        </div>
    );
}

export default MovieCard;
