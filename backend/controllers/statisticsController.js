const { readMovies } = require("../utils/movieStorage");

const getStatistics = async (req, res) => {
    try {
        const movies = await readMovies();

        // Total movies
        const totalMovies = movies.length;

        // Watched movies
        const watchedMovies = movies.filter(
            movie => movie.status === "WATCHED"
        );

        const watchedCount = watchedMovies.length;

        // Planned movies
        const plannedCount = movies.filter(
            movie => movie.status === "PLANNED"
        ).length;

        // Currently watching movies
        const watchingCount = movies.filter(
            movie => movie.status === "WATCHING"
        ).length;

        // Favorites
        const favoritesCount = movies.filter(
            movie => movie.isFavorite === true
        ).length;

        // Average rating (only movies with ratings)
        const ratedMovies = movies.filter(
            movie =>
                typeof movie.rating === "number" &&
                movie.rating >= 1 &&
                movie.rating <= 10
        );

        const averageRating = ratedMovies.length > 0
            ? Number(
                (
                    ratedMovies.reduce(
                        (total, movie) => total + movie.rating,
                        0
                    ) / ratedMovies.length
                ).toFixed(2)
            )
            : 0;

        // Total watch time in minutes
        const totalWatchTime = watchedMovies.reduce(
            (total, movie) => total + (movie.duration || 0),
            0
        );

        // Genre distribution
        const genreCounts = {};

        movies.forEach(movie => {
            const genre = movie.genre || "Uncategorized";

            genreCounts[genre] = (genreCounts[genre] || 0) + 1;
        });

        const genreDistribution = Object.entries(genreCounts)
            .map(([genre, count]) => ({
                genre,
                count
            }));

        // Viewing activity by month
        const monthlyActivity = {};

        watchedMovies.forEach(movie => {
            if (!movie.watchedDate) return;

            const date = new Date(movie.watchedDate);

            if (Number.isNaN(date.getTime())) return;

            const month = date.toISOString().slice(0, 7);

            monthlyActivity[month] =
                (monthlyActivity[month] || 0) + 1;
        });

        const viewingActivity = Object.entries(monthlyActivity)
            .sort(([monthA], [monthB]) =>
                monthA.localeCompare(monthB)
            )
            .map(([month, count]) => ({
                month,
                count
            }));

        // Convert watch time into hours and minutes
        const watchTimeHours = Math.floor(totalWatchTime / 60);
        const watchTimeMinutes = totalWatchTime % 60;

        res.status(200).json({
            success: true,
            data: {
                totalMovies,
                watchedCount,
                plannedCount,
                watchingCount,
                favoritesCount,
                averageRating,
                ratedMoviesCount: ratedMovies.length,
                totalWatchTime,
                watchTimeHours,
                watchTimeMinutes,
                genreDistribution,
                viewingActivity
            }
        });

    } catch (error) {
        console.error("Statistics error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to retrieve statistics"
        });
    }
};

module.exports = {
    getStatistics
};
