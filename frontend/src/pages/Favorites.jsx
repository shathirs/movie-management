import MovieCollection from "../components/movies/MovieCollection";

function Favorites() {
    return (
        <MovieCollection
            title="My Favorites"
            description="Your personally selected favorite movies."
            mode="favorites"
        />
    );
}

export default Favorites;
