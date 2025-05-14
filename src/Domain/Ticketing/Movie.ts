import { Entity, UUIDEntityId } from '@domaincrafters/domain';

export class MovieId extends UUIDEntityId {
    private constructor(id?: string) {
        super(id);
    }

    static create(id?: string): MovieId {
        return new MovieId(id);
    }
}

export class Movie extends Entity {
    private readonly _title: string;
    private readonly _duration: number;
    private readonly _genre: string[];
    private readonly _poster : string;

    private constructor(
        id: MovieId,
        title: string,
        duration: number,
        genre: string[],
        poster: string
    ) {
        super(id);
        this._title = title;
        this._duration = duration;
        this._genre = genre;
        this._poster = poster;
    }

    static create(
        id: MovieId,
        title: string,
        duration: number,
        genre: string[],
        poster: string
    ): Movie {
        const movie = new Movie(id, title, duration, genre, poster);
        movie.validateState();

        return movie;
    }

    validateState(): void {
        if (this._title.length === 0) {
            throw new Error('Title must not be empty');
        }
        if (this._duration <= 0) {
            throw new Error('Duration must be greater than 0');
        }
        if (this._genre.length === 0) {
            throw new Error('Genre must not be empty');
        }
        if (this._poster.length === 0) {
            throw new Error('Poster must not be empty');
        }
    }

    get title(): string {
        return this._title;
    }

    get duration(): number {
        return this._duration;
    }

    get genres(): string[] {
        return this._genre;
    }

    get poster(): string {
        return this._poster;
    }
}