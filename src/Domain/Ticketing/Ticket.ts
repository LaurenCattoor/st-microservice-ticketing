import { Entity, UUIDEntityId } from '@domaincrafters/domain';
import { Guard } from '@domaincrafters/std';
import { Movie, Seat } from 'Howestprime.Ticketing/Domain/mod.ts';

export class TicketId extends UUIDEntityId {
    private constructor(id?: string) {
        super(id);
    }

    static create(id?: string): TicketId {
        return new TicketId(id);
    }
}

export class Ticket extends Entity {
    private readonly _price : number;
    private readonly _movie : Movie;
    private readonly _seat : Seat;
    private readonly _date : Date;

    private constructor(
        id: TicketId,
        price: number,
        movie: Movie,
        seat: Seat,
        date: Date
    ) {
        super(id);
        this._price = price;
        this._movie = movie;
        this._seat = seat;
        this._date = date;
    }

    static create(
        id: TicketId,
        price: number,
        movie: Movie,
        seat: Seat,
        date: Date
    ): Ticket {
        const ticket = new Ticket(id, price, movie, seat, date);
        ticket.validateState();

        return ticket;
    }

    validateState(): void {
        Guard.check(this._price, 'Price must be greater than 0').againstNegative();
        Guard.check(this._movie, 'Movie must not be null').againstNullOrUndefined();
        Guard.check(this._seat, 'Seat must not be null').againstNullOrUndefined();
        Guard.check(this._date, 'Date must not be null').againstNullOrUndefined();
    }

    get price(): number {
        return this._price;
    }

    get movie(): Movie {
        return this._movie;
    }

    get seat(): Seat {
        return this._seat;
    }

    get date(): Date {
        return this._date;
    }
}

