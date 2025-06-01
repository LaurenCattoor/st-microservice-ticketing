
import { TicketingDomainEvent } from 'Howestprime.Ticketing/Domain/TicketingDomainEvent.ts';
import { UUID } from '@domaincrafters/std';


export class PaymentFailed extends TicketingDomainEvent {
    public readonly orderId: string;
    public readonly bookingId: string;
    public readonly closeBookingReason: string;

    static create(
        orderId: string,
        bookingId: UUID,
        closeBookingReason: string,
    ): PaymentFailed {
        return new PaymentFailed(orderId, bookingId.toString(), closeBookingReason, new Date());
    }

    private constructor(
        orderId: string,
        bookingId: string,
        closeBookingReason: string,
        occurredOn: Date,
    ) {
        super(PaymentFailed.name, occurredOn);
        this.orderId = orderId;
        this.bookingId = bookingId;
        this.closeBookingReason = closeBookingReason;
    }
}