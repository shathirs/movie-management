import api from "./api";

// Get all movies
export const getMovies = async (params = {}) => {
    const response = await api.get("/movies", { params });
    return response.data;
};

// Get a single movie
export const getMovieById = async (id) => {
    const response = await api.get(`/movies/${id}`);
    return response.data;
};

// Create a movie
export const createMovie = async (movieData) => {
    const response = await api.post("/movies", movieData);
    return response.data;
};

// Update a movie
export const updateMovie = async (id, movieData) => {
    const response = await api.put(`/movies/${id}`, movieData);
    return response.data;
};

// Delete a movie
export const deleteMovie = async (id) => {
    const response = await api.delete(`/movies/${id}`);
    return response.data;
};
