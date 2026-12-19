import { useEffect, useState } from "react";

import { getMovies } from "../services/movieService";
import MovieGrid from "../components/movies/MovieGrid";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

function AllMovies() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getMovies();

                const movieData = Array.isArray(response)
                    ? response
                    : response.data || response.movies || [];

                setMovies(movieData);

            } catch (err) {
                console.error("Movies error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load movies."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    if (loading) {
        return <Loading />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    return (
        <div className="space-y-8">

            <div>
                <h1 className="text-3xl font-bold">
                    All Movies
                </h1>

                <p className="mt-2 text-gray-400">
                    Browse and manage your movie collection.
                </p>
            </div>

            <p className="text-sm text-gray-400">
                Total Movies: {movies.length}
            </p>

            <MovieGrid movies={movies} />

        </div>
    );
}

export default AllMovies;
