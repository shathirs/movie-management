import MovieCollection from "../components/movies/MovieCollection";

function Watchlist() {
    return (
        <MovieCollection
            title="My Watchlist"
            description="Movies you plan to watch or are currently watching."
            mode="watchlist"
        />
    );
}

export default Watchlist;
