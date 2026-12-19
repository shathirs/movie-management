import { useEffect, useState } from "react";
import { Search, X, Plus } from "lucide-react";
import { getMovies, updateMovie, deleteMovie } from "../services/movieService";

import MovieGrid from "../components/movies/MovieGrid";
import MovieForm from "../components/movies/MovieForm";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

function AllMovies() {
    const [movies, setMovies] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Search and filter states
    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("");
    const [year, setYear] = useState("");
    const [status, setStatus] = useState("");

    // Form and reload states
    const [showForm, setShowForm] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);

    // Fetch movies from backend
    useEffect(() => {
        const fetchMovies = async () => {
            try {
                setLoading(true);
                setError("");

                const params = {};

                if (search.trim()) {
                    params.search = search.trim();
                }

                if (genre) {
                    params.genre = genre;
                }

                if (year) {
                    params.year = year;
                }

                if (status) {
                    params.status = status;
                }

                const response = await getMovies(params);

                // Handle different possible API response formats
                const movieData = Array.isArray(response)
                    ? response
                    : Array.isArray(response?.data)
                        ? response.data
                        : Array.isArray(response?.movies)
                            ? response.movies
                            : Array.isArray(response?.data?.movies)
                                ? response.data.movies
                                : [];

                setMovies(movieData);

            } catch (err) {
                console.error("Movies error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load movies. Please try again."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchMovies();

    }, [search, genre, year, status, reloadKey]);

    // Clear all filters
    const clearFilters = () => {
        setSearch("");
        setGenre("");
        setYear("");
        setStatus("");
    };

    // Handle successful movie creation
    const handleMovieCreated = () => {
        setShowForm(false);
        clearFilters();

        setReloadKey((previous) => previous + 1);
    };

    // Delete a movie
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

    // Add or remove a movie from favorites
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
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold text-white">
                        All Movies
                    </h1>

                    <p className="mt-2 text-gray-400">
                        Browse, search and manage your movie collection.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setShowForm((previous) => !previous)}
                    className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
                >
                    {showForm ? (
                        <X size={20} />
                    ) : (
                        <Plus size={20} />
                    )}

                    {showForm ? "Close Form" : "Add Movie"}
                </button>

            </div>

            {/* Add movie form */}
            {showForm && (
                <MovieForm
                    onCreated={handleMovieCreated}
                    onCancel={() => setShowForm(false)}
                />
            )}

            {/* Search and filters */}
            <div className="space-y-4 rounded-xl border border-gray-700 bg-[#243044] p-5">

                {/* Search */}
                <div className="relative">

                    <Search
                        className="absolute left-3 top-3 text-gray-400"
                        size={20}
                    />

                    <input
                        type="text"
                        placeholder="Search movies by title..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-lg border border-gray-600 bg-[#101827] py-3 pl-10 pr-4 text-white outline-none focus:border-red-500"
                    />

                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                    {/* Genre filter */}
                    <select
                        value={genre}
                        onChange={(e) => setGenre(e.target.value)}
                        className="rounded-lg border border-gray-600 bg-[#101827] p-3 text-white"
                    >
                        <option value="">All Genres</option>
                        <option value="Action">Action</option>
                        <option value="Adventure">Adventure</option>
                        <option value="Comedy">Comedy</option>
                        <option value="Drama">Drama</option>
                        <option value="Horror">Horror</option>
                        <option value="Romance">Romance</option>
                        <option value="Sci-Fi">Sci-Fi</option>
                        <option value="Thriller">Thriller</option>
                        <option value="Animation">Animation</option>
                    </select>

                    {/* Release year filter */}
                    <select
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="rounded-lg border border-gray-600 bg-[#101827] p-3 text-white"
                    >
                        <option value="">All Years</option>

                        {Array.from(
                            { length: 2026 - 1970 + 1 },
                            (_, index) => 2026 - index
                        ).map((movieYear) => (
                            <option
                                key={movieYear}
                                value={movieYear}
                            >
                                {movieYear}
                            </option>
                        ))}
                    </select>

                    {/* Status filter */}
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="rounded-lg border border-gray-600 bg-[#101827] p-3 text-white"
                    >
                        <option value="">All Statuses</option>
                        <option value="PLANNED">Planned</option>
                        <option value="WATCHING">Watching</option>
                        <option value="WATCHED">Watched</option>
                    </select>

                </div>

                {/* Clear filters */}
                <button
                    type="button"
                    onClick={clearFilters}
                    className="flex items-center gap-2 text-sm font-medium text-red-400 transition hover:text-red-300"
                >
                    <X size={16} />
                    Clear Filters
                </button>

            </div>

            {/* Movie results */}
            <div>

                <div className="mb-5 flex items-center justify-between">
                    <p className="text-sm text-gray-400">
                        Showing {movies.length} movies
                    </p>
                </div>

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

        </div>
    );
}

export default AllMovies;
