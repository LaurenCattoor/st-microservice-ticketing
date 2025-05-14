import { Movie } from 'Howestprime.Ticketing/Domain/mod.ts';
import { DocumentMapper, MongoDbClient, MongoDbRepository } from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/Shared/mod.ts';
import { MovieRepository } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';


export class MongoDbMovieRepository extends MongoDbRepository<Movie> implements MovieRepository {
    constructor(
        client: MongoDbClient,
        documentMapper: DocumentMapper<Movie>,
    ) {
        super(client, 'movies', documentMapper);
    }
}