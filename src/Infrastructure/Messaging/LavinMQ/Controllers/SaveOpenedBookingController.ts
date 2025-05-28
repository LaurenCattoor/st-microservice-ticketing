import { AmqpController } from 'Howestprime.Ticketing/Infrastructure/Messaging/LavinMQ/Shared/mod.ts';
import { UseCase } from '@domaincrafters/application';
import { SaveOpenedBookingInput } from 'Howestprime.Ticketing/Application/mod.ts';
import { Guard } from '@domaincrafters/std';

export interface SaveOpenedBookingRequest {
    BookingId: string;
    MovieId: string;
    Room: string;
    Time: string;
    StandardVisitors: number;
    DiscountVisitors: number;
    SeatNumbers: number[];
}

export class SaveOpenedBookingController implements AmqpController<SaveOpenedBookingRequest> {
    private readonly saveOpenedBooking: UseCase<SaveOpenedBookingInput, string>;

    constructor(saveOpenedBooking: UseCase<SaveOpenedBookingInput, string>) {
        this.saveOpenedBooking = saveOpenedBooking;
    }

    async handle(request: SaveOpenedBookingRequest): Promise<void> {
        const input: SaveOpenedBookingInput = this.buildInput(request);
        await this.saveOpenedBooking.execute(input);
    }

    private buildInput(request: SaveOpenedBookingRequest): SaveOpenedBookingInput {
        Guard.check(request.BookingId).againstEmpty("Booking ID cannot be empty");
        Guard.check(request.MovieId).againstEmpty("Movie ID cannot be empty");
        Guard.check(request.Room).againstEmpty("Room ID cannot be empty");
        Guard.check(request.Time).againstEmpty("Start time cannot be empty");
        Guard.check(request.StandardVisitors).againstNegative("Number of standard visitors cannot be negative");
        Guard.check(request.DiscountVisitors).againstNegative("Number of discount visitors cannot be negative");
        Guard.check(request.SeatNumbers).againstNullOrUndefined("Seats cannot be empty");

        return {
            bookingId: request.BookingId,
            movieId: request.MovieId,
            roomId: request.Room,
            startTime: new Date(request.Time),
            standardVisitors: request.StandardVisitors,
            discountedVisitors: request.DiscountVisitors,
            seatNumbers: request.SeatNumbers
        };
    }
} 