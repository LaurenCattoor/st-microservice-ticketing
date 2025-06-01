import { Customer, Movie, Ticket, TicketingDomainEvent } from '../mod.ts';

export class TicketsReleased extends TicketingDomainEvent {
    public readonly orderId: string;
    public readonly customer: Customer;
    public readonly movie: Movie;
    public readonly tickets: Ticket[];

     static create(
        orderId: string,
        customer: Customer,
        movie: Movie,
        tickets: Ticket[]
    ): TicketsReleased {
        return new TicketsReleased(orderId, customer, movie, tickets, new Date());
    }

    private constructor(
        orderId: string,
        customer: Customer,
        movie: Movie,
        tickets: Ticket[],
        occurredOn: Date
    ) {
        super(TicketsReleased.name, occurredOn);
        this.orderId = orderId;
        this.customer = customer;
        this.movie = movie;
        this.tickets = tickets;
    }
}