import { Booking, BookingId} from 'Howestprime.Ticketing/Domain/mod.ts';
import { DocumentMapper, mapEntityToDocument } from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/Shared/mod.ts';
import { Document } from '@mongodb';

export class BookingDocumentMapper implements DocumentMapper<Booking> {
    toDocument(booking: Booking): Document {
        const doc = mapEntityToDocument(booking);
        // Forceer startTime naar een geldig Date-object
        doc.startTime = booking.startTime instanceof Date
            ? booking.startTime
            : new Date(booking.startTime);
        return doc;
    }

    reconstitute(document: Document): Booking {
        const startTime = document.startTime instanceof Date
            ? document.startTime
            : new Date(document.startTime);

        //deno-lint-ignore no-explicit-any
        const booking: Booking = new (Booking as any)(
            BookingId.create(document._id),
            document.movieId,
            document.roomId,
            startTime,
            document.numberOfStandardSeats,
            document.numberOfDiscountSeats,
            document.seats
        );
    
        booking.validateState();
        return booking;
    }
}