const fs = require("fs/promises");
const path = require("path");

const moviesFilePath = path.join(
    __dirname,
    "../data/movies.json"
);

// Read all movies
const readMovies = async () => {
    try {
        const data = await fs.readFile(
            moviesFilePath,
            "utf-8"
        );

        const movies = JSON.parse(data);

        if (!Array.isArray(movies)) {
            throw new Error("Invalid movies.json format");
        }

        return movies;
    } catch (error) {
        if (error.code === "ENOENT") {
            return [];
        }

        throw error;
    }
};

// Safely write movies using a temporary file
const writeMovies = async (movies) => {
    const temporaryFilePath = `${moviesFilePath}.tmp`;

    await fs.writeFile(
        temporaryFilePath,
        JSON.stringify(movies, null, 2),
        "utf-8"
    );

    await fs.rename(
        temporaryFilePath,
        moviesFilePath
    );
};

// Serialize movie modifications to prevent
// overlapping read-modify-write operations.
let writeQueue = Promise.resolve();

const updateMovies = (callback) => {
    const operation = writeQueue.then(async () => {
        const movies = await readMovies();

        const result = await callback(movies);

        if (result.save) {
            await writeMovies(movies);
        }

        return result.data;
    });

    writeQueue = operation.catch(() => {});

    return operation;
};

module.exports = {
    readMovies,
    writeMovies,
    updateMovies
};
