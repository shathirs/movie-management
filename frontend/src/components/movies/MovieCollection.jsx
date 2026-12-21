import { useEffect, useState } from "react";

import {
    getMovies,
    updateMovie,
    deleteMovie
} from "../../services/movieService";

import MovieGrid from "./MovieGrid";
import Loading from "../common/Loading";
import ErrorMessage from "../common/ErrorMessage";

function MovieCollection({ title, description, mode }) {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    // Load movies from backend
    useEffect(() => {
        const fetchMovies = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getMovies();

                // Support different API response formats
                const movieData = Array.isArray(response)
                    ? response
                    : Array.isArray(response?.data)
                        ? response.data
                        : Array.isArray(response?.data?.data)
                            ? response.data.data
                            : Array.isArray(response?.data?.movies)
                                ? response.data.movies
                                : Array.isArray(response?.movies)
                                    ? response.movies
                                    : [];

                // Filter movies based on the selected page
                let filteredMovies = movieData;

                if (mode === "watchlist") {
                    filteredMovies = movieData.filter(
                        (movie) =>
                            movie.status === "PLANNED" ||
                            movie.status === "WATCHING"
                    );
                }

                if (mode === "watched") {
                    filteredMovies = movieData.filter(
                        (movie) => movie.status === "WATCHED"
                    );
                }

                if (mode === "favorites") {
                    filteredMovies = movieData.filter(
                        (movie) => movie.isFavorite === true
                    );
                }

                setMovies(filteredMovies);

            } catch (err) {
                console.error("Movie collection error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load movies. Please try again."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchMovies();

    }, [mode, reloadKey]);

    // Delete movie
    const handleDelete = async (movie) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${movie.title}"?`
        );

        if (!confirmed) return;

        try {
            setError("");

            await deleteMovie(movie.id);

            setReloadKey((previous) => previous + 1);

        } catch (err) {
            console.error("Delete movie error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to delete movie."
            );
        }
    };

    // Toggle favorite
    const handleToggleFavorite = async (movie) => {
        try {
            setError("");

            await updateMovie(movie.id, {
                isFavorite: !movie.isFavorite
            });

            setReloadKey((previous) => previous + 1);

        } catch (err) {
            console.error("Favorite update error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to update favorite."
            );
        }
    };

    return (
        <div className="space-y-8">

            {/* Page heading */}
            <div>
                <h1 className="text-3xl font-bold text-white">
                    {title}
                </h1>

                <p className="mt-2 text-gray-400">
                    {description}
                </p>
            </div>

            {/* Movie count */}
            {!loading && !error && (
                <p className="text-sm text-gray-400">
                    Showing {movies.length} movies
                </p>
            )}

            {/* Movie list */}
            {loading ? (
                <Loading />
            ) : error ? (
                <ErrorMessage message={error} />
            ) : (
                <MovieGrid
                    movies={movies}
                    onDelete={handleDelete}
                    onToggleFavorite={handleToggleFavorite}
                />
            )}

        </div>
    );
}

export default MovieCollection;
