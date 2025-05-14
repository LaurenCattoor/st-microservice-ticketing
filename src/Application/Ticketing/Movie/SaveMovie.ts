import { OutputPort, UseCase } from '@domaincrafters/application';
import { MovieRepository, UnitOfWork } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { UUID } from '@domaincrafters/std';
import { Movie, MovieId } from 'Howestprime.Ticketing/Domain/mod.ts';

export interface SaveMovieInput {
    movieId: string;
    title: string;
    duration: number;
    genres: string[];
    posterImage: string;
}

export class SaveMovie implements UseCase<SaveMovieInput> {
    private readonly _movieRepository: MovieRepository;
    private readonly _outputPort: OutputPort<UUID>;
    private readonly _unitOfWork: UnitOfWork;

    constructor(
        movieRepository: MovieRepository,
        outputPort: OutputPort<UUID>,
        unitOfWork: UnitOfWork
    ) {
        this._movieRepository = movieRepository;
        this._outputPort = outputPort;
        this._unitOfWork = unitOfWork;
    }

    async execute(input: SaveMovieInput): Promise<void> {
        await this._unitOfWork.do(async () => {
            const movieId = MovieId.create(input.movieId);
            
            const movie: Movie = Movie.create(movieId, input.title, input.duration, input.genres, input.posterImage);

            await this._movieRepository.save(movie);

            this._outputPort.present(UUID.parse(movie.id.toString()));
        });
    }
    
}