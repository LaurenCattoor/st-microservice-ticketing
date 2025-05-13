import { Entity, UUIDEntityId } from '@domaincrafters/domain';
import { Guard, UUID } from '@domaincrafters/std';
import { Customer, Ticket } from 'Howestprime.Ticketing/Domain/mod.ts';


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
    private readonly _tickets: Ticket[];
    private readonly _price : number;
    private readonly _status: string;
    private readonly _paymentStatus: string;


    private constructor(
        id: OrderId,
        bookingId: UUID,
        customer: Customer,
        tickets: Ticket[],
        price: number,
        status: string,
        paymentStatus: string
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
        price: number,
        status: string,
        paymentStatus: string
    ): Order {
        const order = new Order(OrderId.create(), bookingId, customer, tickets, price, status, paymentStatus);
        order.validateState();

        return order;
    }

    validateState(): void {
        this._tickets.forEach((ticket: Ticket) => ticket.validateState());
        Guard.check(this._price > 0, 'Price must be greater than 0');
        Guard.check(this._status.length > 0, 'Status must not be empty');
        Guard.check(this._paymentStatus.length > 0, 'Payment status must not be empty');
        Guard.check(this._customer.validateState(), 'Customer is not valid');
        Guard.check(this._bookingId.value.length > 0, 'Booking ID must not be empty');
        Guard.check(this._tickets.length > 0, 'Tickets must not be empty');
    }
}