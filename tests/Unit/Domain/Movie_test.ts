import { assertEquals } from '@std/assert';
import { Movie, MovieId } from 'Howestprime.Ticketing/Domain/mod.ts';

Deno.test("Creating a movie with valid data", () => {
    const movieId = MovieId.create();
    const title = "Movie Title";
    const duration = 120;
    const genres = ["Action", "Drama"];
    const posterUrl = "https://example.com/poster.jpg";

    const movie = Movie.create(movieId, title, duration, genres, posterUrl);

    assertEquals(movie.title, title);
    assertEquals(movie.duration, duration);
    assertEquals(movie.genres, genres);
    assertEquals(movie.poster, posterUrl);
});

Deno.test("Creating a movie with empty title", () => {
    const movieId = MovieId.create();
    const title = "";
    const duration = 120;
    const genres = ["Action", "Drama"];
    const posterUrl = "https://example.com/poster.jpg";

    try {
        Movie.create(movieId, title, duration, genres, posterUrl);
    } catch (error) {
        if (error instanceof Error) {
            assertEquals(error.message, `Title must not be empty cannot be empty. Actual value: "${title}".`);
        } else {
            throw error;
        }
    }
});

Deno.test("Creating a movie with zero duration", () => {
    const movieId = MovieId.create();
    const title = "Movie Title";
    const duration = 0;
    const genres = ["Action", "Drama"];
    const posterUrl = "https://example.com/poster.jpg";

    try {
        Movie.create(movieId, title, duration, genres, posterUrl);
    } catch (error) {
        if (error instanceof Error) {
            assertEquals(error.message, 'Duration must be greater than 0');
        } else {
            throw error;
        }
    }
});

Deno.test("Creating a movie with empty genres", () => {
    const movieId = MovieId.create();
    const title = "Movie Title";
    const duration = 120;
    const genres: string[] = [];
    const posterUrl = "https://example.com/poster.jpg";

    try {
        Movie.create(movieId, title, duration, genres, posterUrl);
    } catch (error) {
        if (error instanceof Error) {
            assertEquals(error.message, `Genre must not be empty cannot be empty. Actual value: [].`);
        } else {
            throw error;
        }
    }
});

Deno.test("Creating a movie with empty poster URL", () => {
    const movieId = MovieId.create();
    const title = "Movie Title";
    const duration = 120;
    const genres = ["Action", "Drama"];
    const posterUrl = "";

    try {
        Movie.create(movieId, title, duration, genres, posterUrl);
    } catch (error) {
        if (error instanceof Error) {
            assertEquals(error.message, `Poster must not be empty cannot be empty. Actual value: "${posterUrl}".`);	
        } else {
            throw error;
        }
    }
});