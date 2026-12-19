import { useState } from "react";
import {
    createMovie,
    updateMovie
} from "../../services/movieService";

function MovieForm({ movie, onCreated, onUpdated, onCancel }) {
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

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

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

        const movieData = {
            title: formData.title.trim(),
            releaseYear: Number(formData.releaseYear),
            genre: formData.genre.trim(),
            duration: Number(formData.duration),
            director: formData.director.trim(),
            posterUrl: formData.posterUrl.trim(),
            description: formData.description.trim(),
            status: formData.status,
            isFavorite: formData.isFavorite
        };

        if (formData.rating !== "") {
            movieData.rating = Number(formData.rating);
        }

        if (formData.review.trim()) {
            movieData.review = formData.review.trim();
        }

        if (formData.watchedDate) {
            movieData.watchedDate = formData.watchedDate;
        }

        try {
            setLoading(true);

            if (movie) {
                await updateMovie(movie.id, movieData);
                onUpdated?.();
            } else {
                await createMovie(movieData);
                onCreated?.();
            }

        } catch (err) {
            console.error("Movie save error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save movie. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-lg border border-gray-600 bg-[#101827] p-3 text-white outline-none focus:border-red-500";

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl border border-gray-700 bg-[#243044] p-6"
        >
            <h2 className="text-xl font-semibold">
                {movie ? "Edit Movie" : "Add New Movie"}
            </h2>

            {error && (
                <div className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Movie Title *
                    </label>
                    <input
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className={inputClass}
                        required
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Release Year *
                    </label>
                    <input
                        type="number"
                        name="releaseYear"
                        value={formData.releaseYear}
                        onChange={handleChange}
                        className={inputClass}
                        min="1888"
                        max="2100"
                        required
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Genre *
                    </label>
                    <input
                        name="genre"
                        value={formData.genre}
                        onChange={handleChange}
                        className={inputClass}
                        required
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Duration (minutes) *
                    </label>
                    <input
                        type="number"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        className={inputClass}
                        min="1"
                        required
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Director
                    </label>
                    <input
                        name="director"
                        value={formData.director}
                        onChange={handleChange}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Poster Image URL
                    </label>
                    <input
                        type="url"
                        name="posterUrl"
                        value={formData.posterUrl}
                        onChange={handleChange}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Watch Status *
                    </label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className={inputClass}
                    >
                        <option value="PLANNED">Planned</option>
                        <option value="WATCHING">Watching</option>
                        <option value="WATCHED">Watched</option>
                    </select>
                </div>

                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Rating (1–10)
                    </label>
                    <input
                        type="number"
                        name="rating"
                        value={formData.rating}
                        onChange={handleChange}
                        className={inputClass}
                        min="1"
                        max="10"
                        step="0.1"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm text-gray-300">
                        Watched Date
                    </label>
                    <input
                        type="date"
                        name="watchedDate"
                        value={formData.watchedDate}
                        onChange={handleChange}
                        className={inputClass}
                    />
                </div>
            </div>

            <div>
                <label className="mb-2 block text-sm text-gray-300">
                    Description
                </label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className={inputClass}
                    rows="3"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm text-gray-300">
                    Your Review
                </label>
                <textarea
                    name="review"
                    value={formData.review}
                    onChange={handleChange}
                    className={inputClass}
                    rows="3"
                />
            </div>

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

            <div className="flex flex-wrap gap-3">
                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-red-600 px-6 py-3 font-semibold hover:bg-red-700 disabled:opacity-50"
                >
                    {loading
                        ? "Saving..."
                        : movie
                            ? "Update Movie"
                            : "Save Movie"}
                </button>

                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg bg-gray-600 px-6 py-3 font-semibold hover:bg-gray-700"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}

export default MovieForm;
