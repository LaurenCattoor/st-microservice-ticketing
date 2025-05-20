import { AmqpController } from 'Howestprime.Ticketing/Infrastructure/Messaging/LavinMQ/Shared/mod.ts';
import { UseCase } from '@domaincrafters/application';
import { SaveOpenedBookingInput } from 'Howestprime.Ticketing/Application/mod.ts';
import { Guard } from '@domaincrafters/std';

export interface SaveOpenedBookingRequest {
    id: string;
    movieId: string;
    roomId: string;
    startTime: string;
    numberOfStandardVisitors: number;
    numberOfDiscountVisitors: number;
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
        Guard.check(request.id).againstEmpty("Booking ID cannot be empty");
        Guard.check(request.movieId).againstEmpty("Movie ID cannot be empty");
        Guard.check(request.roomId).againstEmpty("Room ID cannot be empty");
        Guard.check(request.startTime).againstEmpty("Start time cannot be empty");
        Guard.check(request.numberOfStandardVisitors).againstNegative("Number of standard visitors cannot be negative");
        Guard.check(request.numberOfDiscountVisitors).againstNegative("Number of discount visitors cannot be negative");
        Guard.check(request.seatNumbers).againstNullOrUndefined("Seats cannot be empty");

        return {
            bookingId: request.id,
            movieId: request.movieId,
            roomId: request.roomId,
            startTime: new Date(request.startTime),
            numberOfStandardSeats: request.numberOfStandardVisitors,
            numberOfDiscountSeats: request.numberOfDiscountVisitors,
            seatNumbers: request.seatNumbers
        };
    }
} 