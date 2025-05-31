import { Document } from '@mongodb';
import { Payment, PaymentId } from 'Howestprime.Ticketing/Domain/mod.ts';
import { DocumentMapper, mapEntityToDocument } from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/Shared/mod.ts';

export class PaymentDocumentMapper  implements DocumentMapper<Payment> {
    toDocument(payment: Payment): Document {
        return mapEntityToDocument(payment);
    }

    reconstitute(document: Document): Payment {
        // deno-lint-ignore no-explicit-any
        const payment: Payment = new (Payment as any)(
            PaymentId.create(document._id),
            document.cardNumber,
            document.expiryDate,
            document.cvv,
            document.orderId,
            document.bookingId,
            document.amount,
            document.status
        );

        payment.validateState();
        return payment;
    }
}