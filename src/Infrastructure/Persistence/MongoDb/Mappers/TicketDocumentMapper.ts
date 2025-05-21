import { Document } from '@mongodb';
import { Ticket } from '../../../../Domain/mod.ts';
import { DocumentMapper, mapEntityToDocument } from '../Shared/DocumentMapper.ts';

export class TicketDocumentMapper implements DocumentMapper<Ticket> {
    toDocument(ticket: Ticket): Document {
        return mapEntityToDocument(ticket);
    }

    reconstitute(document: Document): Ticket {
        //deno-lint-ignore no-explicit-any
        const ticket: Ticket = new (Ticket as any)(
            document._id,
            document.price,
            document.movie,
            document.seat,
            document.date,
        );

        ticket.validateState();
        return ticket;
    }
}