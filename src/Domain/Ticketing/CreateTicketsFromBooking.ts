import { Booking, Movie, Ticket } from 'Howestprime.Ticketing/Domain/mod.ts';
import { TicketId } from './Ticket.ts';

const PRICES = {
    standardVisitors: 12,
    discountedVisitors: 9,
};

export class CreateTicketsFromBooking {
    private constructor() {}

    public static create() {
        return new CreateTicketsFromBooking();
    }

    execute(booking: Booking, movie: Movie): Ticket[] {
        const tickets: Ticket[] = [];

        
        for (let i = 0; i < booking.standardVisitors; i++) {
            const seat = booking.seats[i];
            if (seat) {
                tickets.push(Ticket.create(
                    TicketId.create(),
                    PRICES.standardVisitors,
                    movie,
                    seat,
                    booking.startTime
                ));
            }
        }

        for (let i = booking.standardVisitors; i < (booking.discountedVisitors + booking.standardVisitors); i++) {
            const seat = booking.seats[i];
            if (seat) {
                tickets.push(Ticket.create(
                    TicketId.create(),
                    PRICES.discountedVisitors,
                    movie,
                    seat,
                    booking.startTime
                ));
            }
        }

        return tickets;
    }
}
