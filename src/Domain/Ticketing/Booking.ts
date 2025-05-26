import { Entity, UUIDEntityId } from '@domaincrafters/domain';
import { Guard, UUID } from '@domaincrafters/std';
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
        this.ensureMovieIdIsNotNull();
        this.ensureRoomIdIsNotNull();
        this.ensureStartTimeIsNotNull();
        this.ensureStandardVisitorsAreNotNegative();
        this.ensureDiscountedVisitorsAreNotNegative();
        this.ensureSeatsAreNotEmpty();
        this.ensureVisitors(); 
    }   

    private ensureMovieIdIsNotNull(): void {
        Guard.check(this._movieId).againstNullOrUndefined("Movie ID must not be null");
    }

    private ensureRoomIdIsNotNull(): void {
        Guard.check(this._roomId).againstNullOrUndefined("Room ID must not be null");
    }

    private ensureStartTimeIsNotNull(): void {
        Guard.check(this._startTime).againstNullOrUndefined("Start time must not be null");
    }

    private ensureStandardVisitorsAreNotNegative(): void {
        Guard.check(this._standardVisitors).againstNegative("Standard visitors must not be negative");
    }

    private ensureDiscountedVisitorsAreNotNegative(): void {
        Guard.check(this._discountedVisitors).againstNegative("Discounted visitors must not be negative");
    }

    private ensureSeatsAreNotEmpty(): void {
        Guard.check(this._seats).againstEmpty("Seats must not be empty");
    }

    private ensureVisitors(): void {
        const totalVisitors = this._standardVisitors + this._discountedVisitors;
        Guard.check(totalVisitors).againstZero("Total visitors must be greater than zero");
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