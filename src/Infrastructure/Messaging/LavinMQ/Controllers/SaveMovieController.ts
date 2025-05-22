import { AmqpController } from 'Howestprime.Ticketing/Infrastructure/Messaging/LavinMQ/Shared/mod.ts';
import { UseCase } from '@domaincrafters/application';
import { SaveMovieInput } from 'Howestprime.Ticketing/Application/mod.ts';
import { Guard } from '@domaincrafters/std';


export interface SaveMovieRequest {
    MovieId : string;
    Title: string;
    Duration: number;
    Genre: string[];
    PosterUrl: string;
}

export class SaveMovieController implements AmqpController<SaveMovieRequest>{
    private readonly saveMovie: UseCase<SaveMovieInput, string>;

    constructor(saveMovie: UseCase<SaveMovieInput, string>) {
        this.saveMovie = saveMovie;
    }

    async handle(request: SaveMovieRequest): Promise<void> {
        const input: SaveMovieInput = this.buildInput(request);
        await this.saveMovie.execute(input);
        
    }

    private buildInput(request: SaveMovieRequest): SaveMovieInput {
        console.log(request);
        Guard.check(request.MovieId).againstEmpty("Movie ID cannot be empty");
        Guard.check(request.Title).againstEmpty("Movie title cannot be empty");
        Guard.check(request.Duration).againstNegative("Movie duration cannot be empty");
        Guard.check(request.Genre).againstEmpty("Movie genres cannot be empty");
        Guard.check(request.PosterUrl).againstEmpty("Movie poster cannot be empty");

        return {
            movieId: request.MovieId,
            title: request.Title,
            duration: request.Duration,
            genres: request.Genre,
            posterImage: request.PosterUrl
        };
    }

}