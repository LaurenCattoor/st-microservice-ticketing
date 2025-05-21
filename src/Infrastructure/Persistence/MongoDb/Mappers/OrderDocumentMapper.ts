import { Document } from '@mongodb';
import { Order, OrderId } from '../../../../Domain/mod.ts';
import { DocumentMapper, mapEntityToDocument } from '../Shared/mod.ts';

export class OrderDocumentMapper implements DocumentMapper<Order> {
    toDocument(order: Order): Document {
        const doc = mapEntityToDocument(order);
    
        // Zorg dat elke ticket-datum een Date-object is
        if (doc.tickets && Array.isArray(doc.tickets)) {
            //deno-lint-ignore no-explicit-any
            doc.tickets = doc.tickets.map((ticket: any) => ({
                ...ticket,
                date: ticket.date ? new Date(ticket.date) : null,
            }));
        }
    
        return doc;
    }

    reconstitute(document: Document): Order {
        //deno-lint-ignore no-explicit-any
        const order: Order = new (Order as any)(
            OrderId.create(document._id),
            document.bookingId,
            document.customer,
            document.tickets,
            document.price,
            document.status,
            document.paymentStatus,
        );

        order.validateState();
        return order;
    }
}