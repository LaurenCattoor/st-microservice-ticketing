import { Entity, UUIDEntityId } from '@domaincrafters/domain';
import { DomainException, Guard, UUID } from '@domaincrafters/std';
import { Customer, Movie, PaymentFailed, PaymentStatus, PaymentSuccess, Ticket, TicketsReleased } from 'Howestprime.Ticketing/Domain/mod.ts';
import { DomainEventPublisher } from '../Shared/mod.ts';



export class OrderId extends UUIDEntityId{
    private constructor(id?: string) {
        super(id);
    }

    static create(id?: string): OrderId {
        return new OrderId(id);
    }
}

export class Order extends Entity{
    private readonly _bookingId: UUID;
    private readonly _customer: Customer; 
    private readonly _tickets: Ticket[] = [];
    private readonly _price : number;
    private  _status: OrderStatus;
    private _paymentStatus: PaymentStatus;


    private constructor(
        id: OrderId,
        bookingId: UUID,
        customer: Customer,
        tickets: Ticket[],
        price: number,
        status: OrderStatus,
        paymentStatus: PaymentStatus
    ) {
        super(id);
        this._bookingId = bookingId;
        this._customer = customer;
        this._tickets = tickets;
        this._price = price;
        this._status = status;
        this._paymentStatus = paymentStatus;
    }

    static create(
        bookingId: UUID,
        customer: Customer,
        tickets: Ticket[],
        status: OrderStatus,
        paymentStatus: PaymentStatus
    ): Order {
        const price = tickets.reduce((total, ticket) => total + ticket.price, 0);
    
        const order = new Order(OrderId.create(), bookingId, customer, tickets, price, status, paymentStatus);
        order.validateState();
    
        return order;
    }

    validateState(): void {
        this.ensureCustomerIsValid();
        this.ensureBookingIdIsValid();
        this.ensureTicketsAreNotEmpty();
        this.ensureStatusIsValid();
        this.ensurePaymentStatusIsValid();
    }

    ensureCustomerIsValid(): void {
        Guard.check(this._customer, 'customer', DomainException).againstNullOrUndefined();
    }

    ensureBookingIdIsValid(): void {
        Guard.check(this._bookingId, 'bookingId', DomainException).againstNullOrUndefined();
    }

    ensureTicketsAreNotEmpty(): void {
        Guard.check(this._tickets, 'tickets', DomainException).againstEmpty();
    }

   ensureStatusIsValid(): void {
        Guard.check(this._status, 'status', DomainException).againstEmpty();
}

    ensurePaymentStatusIsValid(): void {
        Guard.check(this._paymentStatus, 'paymentStatus', DomainException).againstEmpty();
    }

    get bookingId(): UUID {
        return this._bookingId;
    }

    get customer(): Customer {
        return this._customer;
    }

    get tickets(): Ticket[] {
        return this._tickets;
    }

    get price(): number {
        return this._price;
    }

    get status(): OrderStatus {
        return this._status;
    }

    get paymentStatus(): PaymentStatus {
        return this._paymentStatus;
    }

    payOrder(success: boolean): void {
        if (this._paymentStatus === PaymentStatus.Success) {
            throw new DomainException('Order is already paid.');
        }

        if (success) {
            this._paymentStatus = PaymentStatus.Success;
            this._status = OrderStatus.Closed;
            DomainEventPublisher.instance().publish(PaymentSuccess.create(this._bookingId, 'PaymentSuccess'));

        } else {
            this._paymentStatus = PaymentStatus.Failed;
            DomainEventPublisher.instance().publish(PaymentFailed.create(this.id.toString(), this._bookingId, 'PaymentFailed'));
        }

    }

    releaseTickets(movie: Movie): void {
        if (this._status === OrderStatus.Closed ) {
            throw new DomainException('Cannot release tickets for a closed order.');
        }

        DomainEventPublisher.instance().publish(TicketsReleased.create(this.id.toString(),this._customer, movie , this._tickets));

    }

    cancelOrder(): void {
        if (this._status === OrderStatus.Closed) {
            throw new DomainException('Cannot cancel a closed order.');
        }

        this._status = OrderStatus.Cancelled;
    }
}

export enum OrderStatus {
    Open = 'Open',
    Closed = 'Closed',  
    Cancelled = 'Cancelled',
}