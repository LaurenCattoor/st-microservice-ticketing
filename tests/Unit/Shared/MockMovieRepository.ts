import { assert } from '@std/assert';
import { Optional, UUID } from '@domaincrafters/std';
import { MovieRepository } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { Movie, MovieId } from 'Howestprime.Ticketing/Domain/mod.ts';

export class MockMovieRepository implements MovieRepository {
        private readonly _defaultId: MovieId = MovieId.create(UUID.create().toString());
    private readonly _defaultMovie: Movie = Movie.create(
        this._defaultId,
        'Default Movie',
        120,
        ['Action', 'Drama'],
        'https://example.com/default-poster.jpg',
    );
    private _byIdResult: Movie = this._defaultMovie;
    private readonly _saveParam: Map<string, Movie> = new Map<string, Movie>();
    private readonly _saveCalledTimes: Map<string, number> = new Map<string, number>();
    private readonly _removeCalledTimes: Map<string, number> = new Map<string, number>();
    private readonly _removeParam: Map<string, Movie> = new Map<string, Movie>();
    private readonly _byIdParam: string[] = [];
    private readonly _byIdCalledTimes: Map<string, number> = new Map<string, number>();

    save(movie: Movie): Promise<void> {
        this._saveParam.set(movie.id.toString(), movie);
        this._saveCalledTimes.set(
            movie.id.toString(),
            (this._saveCalledTimes.get(movie.id.toString()) || 0) + 1,
        );
        return Promise.resolve();
    }

    remove(movie: Movie): Promise<void> {
        this._removeParam.set(movie.id.toString(), movie);
        this._removeCalledTimes.set(
            movie.id.toString(),
            (this._removeCalledTimes.get(movie.id.toString()) || 0) + 1,
        );
        return Promise.resolve();
    }

    byId(id: MovieId): Promise<Optional<Movie>> {
        this._byIdParam.push(id.toString());
        this._byIdCalledTimes.set(id.toString(), (this._byIdCalledTimes.get(id.toString()) || 0) + 1);

        if (!this._byIdResult.id.equals(id)) {
            return Promise.resolve(Optional.empty<Movie>());
        }

        return Promise.resolve(Optional.of<Movie>(this._byIdResult));
    }

    setByIdResult(movie: Movie): void {
        this._byIdResult = movie;
    }

    assertByIdCalledWith(id: MovieId, times: number): void {
        assert(
            this._byIdParam.filter((param) => param === id.toString()).length > 0,
            `Expected byId to be called with ${id.toString()}, but got ${this._byIdParam[0]}`,
        );
        assert(
            this._byIdCalledTimes.get(id.toString()) === times,
            `Expected ${times} calls to byId, but got ${this._byIdCalledTimes.get(id.toString())}`,
        );
    }

    assertSaveCalledWith(movie: Movie, times: number): void {
        this.assertMovieEquals(this._saveParam.get(movie.id.toString())!, movie);
        assert(
            this._saveCalledTimes.get(movie.id.toString()) === times,
            `Expected ${times} calls to save, but got ${
                this._saveCalledTimes.get(movie.id.toString())
            }`,
        );
    }

    assertRemoveCalledWith(movie: Movie, times: number): void {
        this.assertMovieEquals(this._removeParam.get(movie.id.toString())!, movie);
        assert(
            this._removeCalledTimes.get(movie.id.toString()) === times,
            `Expected ${times} calls to remove, but got ${
                this._removeCalledTimes.get(movie.id.toString())
            }`,
        );
    }

    getMovieFromCall(index: number): Movie {
        return Array.from(this._saveParam.values())[index]!;
    }

    private assertMovieEquals(movie1: Movie, movie2: Movie): void {
        assert(movie1.id.equals(movie2.id), `Expected ${movie1.id} to be equal to ${movie2.id}`);
        assert(
            movie1.title === movie2.title,
            `Expected ${movie1.title} to be equal to ${movie2.title}`,
        );
        assert(
            movie1.duration === movie2.duration,
            `Expected ${movie1.duration} to be equal to ${movie2.duration}`,
        );
        assert(
            JSON.stringify(movie1.genres) === JSON.stringify(movie2.genres),
            `Expected genres ${movie1.genres} to be equal to ${movie2.genres}`,
        );
        assert(
            movie1.poster === movie2.poster,
            `Expected ${movie1.poster} to be equal to ${movie2.poster}`,
        );
    }
}