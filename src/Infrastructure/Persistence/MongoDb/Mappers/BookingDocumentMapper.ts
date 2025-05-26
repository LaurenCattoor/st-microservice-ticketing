import { Booking, BookingId} from 'Howestprime.Ticketing/Domain/mod.ts';
import { DocumentMapper, mapEntityToDocument } from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/Shared/mod.ts';
import { Document } from '@mongodb';

export class BookingDocumentMapper implements DocumentMapper<Booking> {
    toDocument(booking: Booking): Document {
        return mapEntityToDocument(booking);
    }

    reconstitute(document: Document): Booking {

        //deno-lint-ignore no-explicit-any
        const booking: Booking = new (Booking as any)(
            BookingId.create(document._id),
            document.movieId,
            document.roomId,
            document.startTime,
            document.standardVisitors,
            document.discountedVisitors,
            document.seats
        );
    
        booking.validateState();
        return booking;
    }
}