import MovieCard from "./MovieCard";

function MovieGrid({ movies }) {
    if (!movies || movies.length === 0) {
        return (
            <div className="rounded-xl border border-gray-700 bg-[#243044] p-10 text-center">
                <h3 className="text-lg font-semibold">
                    No Movies Found
                </h3>

                <p className="mt-2 text-gray-400">
                    Your movie collection is currently empty.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {movies.map((movie) => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                />
            ))}
        </div>
    );
}

export default MovieGrid;
