const express = require("express");

const router = express.Router();

const {
    getMovies,
    getMovieById,
    createMovie,
    updateMovie,
    deleteMovie
} = require("../controllers/movieController");

// GET all movies
router.get("/", getMovies);

// GET movie by ID
router.get("/:id", getMovieById);

// CREATE movie
router.post("/", createMovie);

// UPDATE movie
router.put("/:id", updateMovie);

// DELETE movie
router.delete("/:id", deleteMovie);

module.exports = router;
