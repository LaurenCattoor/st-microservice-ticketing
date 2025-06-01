
import { TicketingDomainEvent } from 'Howestprime.Ticketing/Domain/TicketingDomainEvent.ts';
import { UUID } from '@domaincrafters/std';


export class PaymentFailed extends TicketingDomainEvent {
    public readonly bookingId: string;
    public readonly closeBookingReason: string;

    static create(
        bookingId: UUID,
        closeBookingReason: string,
    ): PaymentFailed {
        return new PaymentFailed(bookingId.toString(), closeBookingReason, new Date());
    }

    private constructor(
        bookingId: string,
        closeBookingReason: string,
        occurredOn: Date,
    ) {
        super(PaymentFailed.name, occurredOn);
        this.bookingId = bookingId;
        this.closeBookingReason = closeBookingReason;
    }
}