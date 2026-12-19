import MovieCard from "./MovieCard";
import EmptyState from "../common/EmptyState";

function MovieGrid({
    movies,
    onDelete,
    onToggleFavorite
}) {
    if (!movies || movies.length === 0) {
        return (
            <EmptyState
                title="No movies found"
                message="Try changing your search or filters, or add a new movie."
            />
        );
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {movies.map((movie) => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                    onDelete={onDelete}
                    onToggleFavorite={onToggleFavorite}
                />
            ))}
        </div>
    );
}

export default MovieGrid;
