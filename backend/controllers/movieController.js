const { randomUUID } = require("crypto");

const {
    readMovies,
    updateMovies
} = require("../utils/movieStorage");

const VALID_STATUSES = [
    "PLANNED",
    "WATCHING",
    "WATCHED"
];

// Validate movie information
const validateMovie = (data, isUpdate = false) => {
    const errors = [];

    if (!isUpdate || data.title !== undefined) {
        if (
            typeof data.title !== "string" ||
            !data.title.trim()
        ) {
            errors.push("Movie title is required");
        }
    }

    if (data.status !== undefined) {
        if (!VALID_STATUSES.includes(data.status)) {
            errors.push(
                "Status must be PLANNED, WATCHING or WATCHED"
            );
        }
    }

    if (data.rating !== undefined && data.rating !== null) {
        if (
            typeof data.rating !== "number" ||
            !Number.isInteger(data.rating) ||
            data.rating < 1 ||
            data.rating > 10
        ) {
            errors.push("Rating must be an integer between 1 and 10");
        }
    }

    if (data.isFavorite !== undefined) {
        if (typeof data.isFavorite !== "boolean") {
            errors.push("isFavorite must be a boolean");
        }
    }

    if (data.releaseYear !== undefined) {
        if (
            !Number.isInteger(data.releaseYear) ||
            data.releaseYear < 1888 ||
            data.releaseYear > new Date().getFullYear() + 10
        ) {
            errors.push("Please provide a valid release year");
        }
    }

    if (data.duration !== undefined) {
        if (
            !Number.isInteger(data.duration) ||
            data.duration <= 0
        ) {
            errors.push("Duration must be a positive integer");
        }
    }

    if (data.genre !== undefined) {
        if (
            typeof data.genre !== "string" ||
            !data.genre.trim()
        ) {
            errors.push("Genre must be a non-empty string");
        }
    }

    if (data.director !== undefined &&
        typeof data.director !== "string") {
        errors.push("Director must be a string");
    }

    if (data.posterUrl !== undefined &&
        typeof data.posterUrl !== "string") {
        errors.push("Poster URL must be a string");
    }

    if (data.description !== undefined &&
        typeof data.description !== "string") {
        errors.push("Description must be a string");
    }

    if (data.review !== undefined &&
        typeof data.review !== "string") {
        errors.push("Review must be a string");
    }

    return errors;
};

// Get all movies
const getMovies = async (req, res) => {
    try {
        const movies = await readMovies();

        res.status(200).json({
            success: true,
            count: movies.length,
            data: movies
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to retrieve movies"
        });
    }
};

// Get a single movie
const getMovieById = async (req, res) => {
    try {
        const movies = await readMovies();

        const movie = movies.find(
            (item) => item.id === req.params.id
        );

        if (!movie) {
            return res.status(404).json({
                success: false,
                message: "Movie not found"
            });
        }

        res.status(200).json({
            success: true,
            data: movie
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to retrieve movie"
        });
    }
};

// Create a movie
const createMovie = async (req, res) => {
    try {
        const errors = validateMovie(req.body);

        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors
            });
        }

        const movie = await updateMovies((movies) => {
            const newMovie = {
                id: randomUUID(),
                title: req.body.title.trim(),
                releaseYear: req.body.releaseYear ?? null,
                genre: req.body.genre?.trim() || "",
                duration: req.body.duration ?? null,
                director: req.body.director?.trim() || "",
                posterUrl: req.body.posterUrl?.trim() || "",
                description: req.body.description?.trim() || "",
                status: req.body.status || "PLANNED",
                rating: req.body.rating ?? null,
                review: req.body.review?.trim() || "",
                isFavorite: req.body.isFavorite ?? false,
                addedDate: new Date().toISOString(),
                watchedDate: null
            };

            if (newMovie.status === "WATCHED") {
                newMovie.watchedDate = new Date().toISOString();
            }

            movies.push(newMovie);

            return {
                save: true,
                data: newMovie
            };
        });

        res.status(201).json({
            success: true,
            message: "Movie created successfully",
            data: movie
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to create movie"
        });
    }
};

// Update a movie
const updateMovie = async (req, res) => {
    try {
        const errors = validateMovie(req.body, true);

        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors
            });
        }

        const allowedFields = [
            "title",
            "releaseYear",
            "genre",
            "duration",
            "director",
            "posterUrl",
            "description",
            "status",
            "rating",
            "review",
            "isFavorite"
        ];

        const updatedMovie = await updateMovies((movies) => {
            const movie = movies.find(
                (item) => item.id === req.params.id
            );

            if (!movie) {
                return {
                    save: false,
                    data: null
                };
            }

            const previousStatus = movie.status;

            allowedFields.forEach((field) => {
                if (req.body[field] !== undefined) {
                    movie[field] =
                        typeof req.body[field] === "string"
                            ? req.body[field].trim()
                            : req.body[field];
                }
            });

            if (
                movie.status === "WATCHED" &&
                previousStatus !== "WATCHED"
            ) {
                movie.watchedDate = new Date().toISOString();
            }

            if (movie.status !== "WATCHED") {
                movie.watchedDate = null;
            }

            return {
                save: true,
                data: movie
            };
        });

        if (!updatedMovie) {
            return res.status(404).json({
                success: false,
                message: "Movie not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Movie updated successfully",
            data: updatedMovie
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to update movie"
        });
    }
};

// Delete a movie
const deleteMovie = async (req, res) => {
    try {
        const deletedMovie = await updateMovies((movies) => {
            const index = movies.findIndex(
                (item) => item.id === req.params.id
            );

            if (index === -1) {
                return {
                    save: false,
                    data: null
                };
            }

            const [removedMovie] = movies.splice(index, 1);

            return {
                save: true,
                data: removedMovie
            };
        });

        if (!deletedMovie) {
            return res.status(404).json({
                success: false,
                message: "Movie not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Movie deleted successfully",
            data: deletedMovie
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to delete movie"
        });
    }
};

module.exports = {
    getMovies,
    getMovieById,
    createMovie,
    updateMovie,
    deleteMovie
};
