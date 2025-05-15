import { Entity, UUIDEntityId } from '@domaincrafters/domain';
import { UUID } from '@domaincrafters/std';
import { Seat } from 'Howestprime.Ticketing/Domain/mod.ts';

export class BookingId extends UUIDEntityId {
    private constructor(id?: string) {
        super(id);
    }

    static create(id?: string): BookingId {
        return new BookingId(id);
    }
}

export class Booking extends Entity{
    private readonly _movieId: UUID;
    private readonly _roomId: UUID;
    private readonly _startTime: Date;
    private readonly _standardVisitors: number;
    private readonly _discountedVisitors: number;
    private readonly _seats : Seat[]

    private constructor(
        id: BookingId,
        movieId: UUID,
        roomId: UUID,
        startTime: Date,
        standardVisitors: number,
        discountedVisitors: number,
        seats: Seat[]
    ) {
        super(id);
        this._movieId = movieId;
        this._roomId = roomId;
        this._startTime = startTime;
        this._standardVisitors = standardVisitors;
        this._discountedVisitors = discountedVisitors;
        this._seats = seats;
    }

    static create(
        id: BookingId,
        movieId: UUID,
        roomId: UUID,
        startTime: Date,
        standardVisitors: number,
        discountedVisitors: number,
        seats: Seat[]
    ): Booking {
        const booking = new Booking(id, movieId, roomId, startTime, standardVisitors, discountedVisitors, seats);
        booking.validateState();

        return booking;
    }

    validateState(): void {
        if (this._movieId === null) {
            throw new Error('Movie ID must not be null');
        }
        if (this._roomId === null) {
            throw new Error('Room ID must not be null');
        }
        if (this._startTime === null) {
            throw new Error('Start time must not be null');
        }
        if( this._standardVisitors + this._discountedVisitors <= 0) {
            throw new Error('Standard and discounted visitors must be greater than 0');
        }
        if (this._seats.length === 0) {
            throw new Error('Seats must not be empty');
        }
    }   

    get movieId(): UUID {
        return this._movieId;
    }

    get roomId(): UUID {
        return this._roomId;
    }

    get startTime(): Date {
        return this._startTime;
    }

    get standardVisitors(): number {
        return this._standardVisitors;
    }

    get discountedVisitors(): number {
        return this._discountedVisitors;
    }

    get seats(): Seat[] {
        return this._seats;
    }
}