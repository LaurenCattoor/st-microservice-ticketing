import { DocumentMapper } from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/Shared/mod.ts';
import { mapEntityToDocument } from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/Shared/DocumentMapper.ts';
import { Document } from '@mongodb';
import { Movie, MovieId } from 'Howestprime.Ticketing/Domain/mod.ts';

export class MovieDocumentMapper implements DocumentMapper<Movie> {
    toDocument(movie: Movie): Document {
        // Zorg dat genres altijd als array wordt opgeslagen
        const doc = mapEntityToDocument(movie);
        doc.genres = Array.isArray(movie.genres) ? movie.genres : [];
        // Verwijder eventueel foutieve 'genre' veld
        delete doc.genre;
        return doc;
    }

    reconstitute(document: Document): Movie {
        // Gebruik alleen het 'genres' veld als array
        const genres = Array.isArray(document.genres) ? document.genres : [];
        //deno-lint-ignore no-explicit-any
        const movie : Movie = new (Movie as any)(
            MovieId.create(document._id),
            document.title,
            document.duration,
            genres,
            document.poster,
        );

        movie.validateState();
        return movie;
    }
}