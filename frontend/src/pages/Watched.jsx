import MovieCollection from "../components/movies/MovieCollection";

function Watched() {
    return (
        <MovieCollection
            title="Watched Movies"
            description="Your collection of movies you have already watched."
            mode="watched"
        />
    );
}

export default Watched;
