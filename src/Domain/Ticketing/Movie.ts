import { Entity, UUIDEntityId } from '@domaincrafters/domain';
import { Guard } from '@domaincrafters/std';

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
    private readonly _genre: string[] = [];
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
       this.ensureTitleIsValid();
         this.ensureDurationIsValid();
        this.ensureGenresAreValid();
        this.ensurePosterIsValid();
    }

    ensureTitleIsValid(): void {
        Guard.check(this._title, 'Title must not be empty').againstEmpty();
    }

    ensureDurationIsValid(): void {
        Guard.check(this._duration, 'Duration must be greater than 0').againstNegative();
    }

    ensureGenresAreValid(): void {
        Guard.check(this._genre, 'Genre must not be empty').againstEmpty();
    }

    ensurePosterIsValid(): void {
        Guard.check(this._poster, 'Poster must not be empty').againstEmpty();
    }

    get title(): string {
        return this._title;
    }

    get duration(): number {
        return this._duration;
    }

    get genre(): string[] {
        return this._genre;
    }

    get poster(): string {
        return this._poster;
    }
}