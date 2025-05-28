import { DocumentMapper } from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/Shared/mod.ts';
import { mapEntityToDocument } from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/Shared/DocumentMapper.ts';
import { Document } from '@mongodb';
import { Movie, MovieId } from 'Howestprime.Ticketing/Domain/mod.ts';

export class MovieDocumentMapper implements DocumentMapper<Movie> {
    toDocument(movie: Movie): Document {
        return mapEntityToDocument(movie);
    }

    reconstitute(document: Document): Movie {
        //deno-lint-ignore no-explicit-any
        const movie : Movie = new (Movie as any)(
            MovieId.create(document._id),
            document.title,
            document.duration,
            document.genres,
            document.poster,
        );

        movie.validateState();
        return movie;
    }
}