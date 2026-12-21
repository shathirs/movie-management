import { useState } from "react";
import { createMovie, updateMovie } from "../../services/movieService";

function MovieForm({ movie, onCreated, onUpdated, onCancel }) {
    const isEditing = Boolean(movie);

    const [formData, setFormData] = useState({
        title: movie?.title || "",
        releaseYear: movie?.releaseYear || "",
        genre: movie?.genre || "",
        duration: movie?.duration || "",
        director: movie?.director || "",
        posterUrl: movie?.posterUrl || "",
        description: movie?.description || "",
        status: movie?.status || "PLANNED",
        rating: movie?.rating ?? "",
        review: movie?.review || "",
        isFavorite: movie?.isFavorite || false,
        watchedDate: movie?.watchedDate
            ? movie.watchedDate.slice(0, 10)
            : ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.title.trim()) {
            setError("Movie title is required.");
            return;
        }

        if (!formData.releaseYear || !Number.isInteger(Number(formData.releaseYear))) {
            setError("Please enter a valid release year.");
            return;
        }

        if (!formData.genre) {
            setError("Please select a movie genre.");
            return;
        }

        if (!formData.duration || Number(formData.duration) <= 0) {
            setError("Please enter a valid movie duration.");
            return;
        }

        if (
            formData.rating !== "" &&
            (
                !Number.isFinite(Number(formData.rating)) ||
                Number(formData.rating) < 1 ||
                Number(formData.rating) > 10
            )
        ) {
            setError("Rating must be between 1 and 10.");
            return;
        }

        if (
            formData.status === "WATCHED" &&
            !formData.watchedDate
        ) {
            setError("Please select the date you watched this movie.");
            return;
        }

        const movieData = {
            ...formData,
            title: formData.title.trim(),
            releaseYear: Number(formData.releaseYear),
            duration: Number(formData.duration),
            rating: formData.rating === ""
                ? null
                : Number(formData.rating),
            director: formData.director.trim(),
            watchedDate: formData.watchedDate || null
        };

        try {
            setLoading(true);

            if (isEditing) {
                await updateMovie(movie.id, movieData);
                onUpdated?.();
            } else {
                await createMovie(movieData);
                onCreated?.();
            }

        } catch (err) {
            console.error("Movie form error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save movie. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-xl border border-gray-700 bg-[#243044] p-6"
        >

            <h2 className="text-xl font-bold text-white">
                {isEditing ? "Edit Movie" : "Add New Movie"}
            </h2>

            {error && (
                <div
                    role="alert"
                    className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
                >
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* Title */}
                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Movie Title *
                    </label>

                    <input
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        maxLength={150}
                        required
                        className="w-full rounded-lg border border-gray-600 bg-[#101827] p-3 text-white outline-none focus:border-red-500"
                        placeholder="Enter movie title"
                    />
                </div>

                {/* Release Year */}
                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Release Year *
                    </label>

                    <input
                        type="number"
                        name="releaseYear"
                        value={formData.releaseYear}
                        onChange={handleChange}
                        min="1888"
                        max="2100"
                        required
                        className="w-full rounded-lg border border-gray-600 bg-[#101827] p-3 text-white outline-none focus:border-red-500"
                        placeholder="2026"
                    />
                </div>

                {/* Genre */}
                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Genre *
                    </label>

                    <select
                        name="genre"
                        value={formData.genre}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-600 bg-[#101827] p-3 text-white outline-none focus:border-red-500"
                    >
                        <option value="">Select Genre</option>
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
                </div>

                {/* Duration */}
                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Duration (minutes) *
                    </label>

                    <input
                        type="number"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        min="1"
                        required
                        className="w-full rounded-lg border border-gray-600 bg-[#101827] p-3 text-white outline-none focus:border-red-500"
                        placeholder="120"
                    />
                </div>

                {/* Director */}
                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Director
                    </label>

                    <input
                        name="director"
                        value={formData.director}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-600 bg-[#101827] p-3 text-white outline-none focus:border-red-500"
                        placeholder="Director name"
                    />
                </div>

                {/* Poster URL */}
                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Poster Image URL
                    </label>

                    <input
                        type="url"
                        name="posterUrl"
                        value={formData.posterUrl}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-600 bg-[#101827] p-3 text-white outline-none focus:border-red-500"
                        placeholder="https://example.com/poster.jpg"
                    />
                </div>

                {/* Status */}
                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Status *
                    </label>

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-600 bg-[#101827] p-3 text-white outline-none focus:border-red-500"
                    >
                        <option value="PLANNED">Planned</option>
                        <option value="WATCHING">Watching</option>
                        <option value="WATCHED">Watched</option>
                    </select>
                </div>

                {/* Rating */}
                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Rating (1–10)
                    </label>

                    <input
                        type="number"
                        name="rating"
                        value={formData.rating}
                        onChange={handleChange}
                        min="1"
                        max="10"
                        step="0.1"
                        className="w-full rounded-lg border border-gray-600 bg-[#101827] p-3 text-white outline-none focus:border-red-500"
                        placeholder="e.g. 9.5"
                    />
                </div>

                {/* Watched date */}
                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Watched Date
                    </label>

                    <input
                        type="date"
                        name="watchedDate"
                        value={formData.watchedDate}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-600 bg-[#101827] p-3 text-white outline-none focus:border-red-500"
                    />
                </div>

            </div>

            {/* Description */}
            <div>
                <label className="mb-2 block text-sm text-gray-300">
                    Description
                </label>

                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    className="w-full rounded-lg border border-gray-600 bg-[#101827] p-3 text-white outline-none focus:border-red-500"
                    placeholder="Enter movie description"
                />
            </div>

            {/* Review */}
            <div>
                <label className="mb-2 block text-sm text-gray-300">
                    Your Review
                </label>

                <textarea
                    name="review"
                    value={formData.review}
                    onChange={handleChange}
                    rows="3"
                    className="w-full rounded-lg border border-gray-600 bg-[#101827] p-3 text-white outline-none focus:border-red-500"
                    placeholder="Write your thoughts about this movie..."
                />
            </div>

            {/* Favorite */}
            <label className="flex items-center gap-3 text-sm text-gray-300">
                <input
                    type="checkbox"
                    name="isFavorite"
                    checked={formData.isFavorite}
                    onChange={handleChange}
                    className="h-4 w-4 accent-red-600"
                />

                Add to Favorites
            </label>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3">

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading
                        ? "Saving..."
                        : isEditing
                            ? "Update Movie"
                            : "Save Movie"}
                </button>

                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg bg-gray-700 px-6 py-3 font-semibold text-white transition hover:bg-gray-600"
                >
                    Cancel
                </button>

            </div>

        </form>
    );
}

export default MovieForm;
