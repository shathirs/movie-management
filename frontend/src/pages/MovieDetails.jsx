import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Star, Heart, Clock, Calendar } from "lucide-react";

import { getMovieById } from "../services/movieService";
import MovieForm from "../components/movies/MovieForm";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

function MovieDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [isEditing, setIsEditing] = useState(false);

    const fetchMovie = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getMovieById(id);

            const movieData =
                response.movie ||
                response.data ||
                response;

            setMovie(movieData);

        } catch (err) {
            console.error("Movie details error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to retrieve movie details."
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMovie();
    }, [id]);

    const handleUpdated = async () => {
        setIsEditing(false);
        await fetchMovie();
    };

    if (loading) {
        return <Loading />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    if (!movie) {
        return <ErrorMessage message="Movie not found." />;
    }

    return (
        <div className="space-y-8">

            <button
                onClick={() => navigate("/movies")}
                className="flex items-center gap-2 text-gray-400 hover:text-white"
            >
                <ArrowLeft size={18} />
                Back to Movies
            </button>

            {isEditing ? (
                <MovieForm
                    movie={movie}
                    onUpdated={handleUpdated}
                    onCancel={() => setIsEditing(false)}
                />
            ) : (
                <>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-[280px_1fr]">

                        <div className="overflow-hidden rounded-xl bg-[#243044]">
                            {movie.posterUrl ? (
                                <img
                                    src={movie.posterUrl}
                                    alt={movie.title}
                                    className="w-full object-cover"
                                />
                            ) : (
                                <div className="flex aspect-[2/3] items-center justify-center text-gray-400">
                                    No Poster Available
                                </div>
                            )}
                        </div>

                        <div className="space-y-5">

                            <div>
                                <h1 className="text-3xl font-bold">
                                    {movie.title}
                                </h1>

                                <p className="mt-2 text-gray-400">
                                    {movie.releaseYear} • {movie.genre}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <span className="rounded-full bg-gray-700 px-4 py-2 text-sm">
                                    {movie.status}
                                </span>

                                {movie.isFavorite && (
                                    <span className="flex items-center gap-2 rounded-full bg-red-500/10 px-4 py-2 text-sm text-red-400">
                                        <Heart size={16} fill="currentColor" />
                                        Favorite
                                    </span>
                                )}
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                <div className="rounded-lg bg-[#243044] p-4">
                                    <p className="text-sm text-gray-400">
                                        Duration
                                    </p>
                                    <p className="mt-2 flex items-center gap-2 font-semibold">
                                        <Clock size={17} />
                                        {movie.duration} minutes
                                    </p>
                                </div>

                                <div className="rounded-lg bg-[#243044] p-4">
                                    <p className="text-sm text-gray-400">
                                        Rating
                                    </p>
                                    <p className="mt-2 flex items-center gap-2 font-semibold text-yellow-400">
                                        <Star size={17} fill="currentColor" />
                                        {movie.rating ?? "Not rated"}{movie.rating != null ? "/10" : ""}
                                    </p>
                                </div>

                            </div>

                            <div>
                                <h2 className="text-lg font-semibold">
                                    Director
                                </h2>
                                <p className="mt-2 text-gray-400">
                                    {movie.director || "Not specified"}
                                </p>
                            </div>

                            <div>
                                <h2 className="text-lg font-semibold">
                                    Description
                                </h2>
                                <p className="mt-2 leading-7 text-gray-400">
                                    {movie.description || "No description available."}
                                </p>
                            </div>

                            <div>
                                <h2 className="text-lg font-semibold">
                                    My Review
                                </h2>
                                <p className="mt-2 leading-7 text-gray-400">
                                    {movie.review || "You haven't written a review yet."}
                                </p>
                            </div>

                            <div>
                                <h2 className="text-lg font-semibold">
                                    Watched Date
                                </h2>
                                <p className="mt-2 flex items-center gap-2 text-gray-400">
                                    <Calendar size={17} />
                                    {movie.watchedDate
                                        ? new Date(movie.watchedDate).toLocaleDateString()
                                        : "Not specified"}
                                </p>
                            </div>

                            <button
                                onClick={() => setIsEditing(true)}
                                className="rounded-lg bg-red-600 px-6 py-3 font-semibold hover:bg-red-700"
                            >
                                Edit Movie
                            </button>

                        </div>
                    </div>
                </>
            )}

        </div>
    );
}

export default MovieDetails;
