import { Document } from '@mongodb';
import { Order, OrderId } from '../../../../Domain/mod.ts';
import { DocumentMapper, mapEntityToDocument } from '../Shared/mod.ts';

export class OrderDocumentMapper implements DocumentMapper<Order> {
    toDocument(order: Order): Document {
        return mapEntityToDocument(order);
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