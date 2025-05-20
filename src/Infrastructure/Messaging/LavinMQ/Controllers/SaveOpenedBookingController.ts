import { AmqpController } from 'Howestprime.Ticketing/Infrastructure/Messaging/LavinMQ/Shared/mod.ts';
import { UseCase } from '@domaincrafters/application';
import { SaveOpenedBookingInput } from 'Howestprime.Ticketing/Application/mod.ts';
import { Guard } from '@domaincrafters/std';

export interface SaveOpenedBookingRequest {
    bookingId: string;
    movieId: string;
    room: string;
    time: string;
    standardVisitors: number;
    discountedVisitors: number;
    seatNumbers: number[];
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
        Guard.check(request.bookingId).againstEmpty("Booking ID cannot be empty");
        Guard.check(request.movieId).againstEmpty("Movie ID cannot be empty");
        Guard.check(request.room).againstEmpty("Room ID cannot be empty");
        Guard.check(request.time).againstEmpty("Start time cannot be empty");
        Guard.check(request.standardVisitors).againstNegative("Number of standard visitors cannot be negative");
        Guard.check(request.discountedVisitors).againstNegative("Number of discount visitors cannot be negative");
        Guard.check(request.seatNumbers).againstNullOrUndefined("Seats cannot be empty");

        return {
            bookingId: request.bookingId,
            movieId: request.movieId,
            roomId: request.room,
            startTime: new Date(request.time),
            numberOfStandardSeats: request.standardVisitors,
            numberOfDiscountSeats: request.discountedVisitors,
            seatNumbers: request.seatNumbers
        };
    }
} 