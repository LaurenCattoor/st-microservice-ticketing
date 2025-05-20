import { AmqpController } from 'Howestprime.Ticketing/Infrastructure/Messaging/LavinMQ/Shared/mod.ts';
import { UseCase } from '@domaincrafters/application';
import { SaveMovieInput } from 'Howestprime.Ticketing/Application/mod.ts';
import { Guard } from '@domaincrafters/std';


export interface SaveMovieRequest {
    id : string;
    title: string;
    duration: number;
    genres: string[];
    posterUrl: string;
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
        Guard.check(request.id).againstEmpty("Movie ID cannot be empty");
        Guard.check(request.title).againstEmpty("Movie title cannot be empty");
        Guard.check(request.duration).againstNegative("Movie duration cannot be empty");
        Guard.check(request.genres).againstEmpty("Movie genres cannot be empty");
        Guard.check(request.posterUrl).againstEmpty("Movie poster cannot be empty");

        return {
            movieId: request.id,
            title: request.title,
            duration: request.duration,
            genres: request.genres,
            posterImage: request.posterUrl
        };
    }

}