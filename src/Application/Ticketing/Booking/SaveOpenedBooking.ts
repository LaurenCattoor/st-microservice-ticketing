import { Booking, BookingId, Seat } from 'Howestprime.Ticketing/Domain/mod.ts';
import { UseCase } from '@domaincrafters/application';
import { BookingRepository, UnitOfWork } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { UUID } from '@domaincrafters/std';

export interface SaveOpenedBookingInput {
    bookingId: string;
    movieId: string;
    roomId: string;
    startTime: Date;
    standardVisitors: number;
    discountedVisitors: number;
    seatNumbers: number[];
}

export class SaveOpenedBooking implements UseCase<SaveOpenedBookingInput, string> {
    private readonly _bookingRepository: BookingRepository;
    private readonly _unitOfWork: UnitOfWork;
    

    constructor(
        bookingRepository: BookingRepository,
        unitOfWork: UnitOfWork
    ) {
        this._bookingRepository = bookingRepository;
        this._unitOfWork = unitOfWork;
    }

    async execute(input: SaveOpenedBookingInput): Promise<string> {
        return await this._unitOfWork.do(async () => {
            const bookingId = BookingId.create(input.bookingId);
            
            console.log(input.movieId);
            const movieId = UUID.parse(input.movieId);
            const roomId = UUID.parse(input.roomId);

            const seats : Seat[] = [];

            if (input.roomId == "f38145ab-9f1e-4778-90f4-b911fb5e15a7" ){
                input.seatNumbers.forEach((seatNumber) => {
                    seats.push(Seat.create("Room 1", seatNumber));
                });
            } else if (input.roomId == "45bfe58a-c9ba-44b6-911e-c1387f6e1ace") {
                input.seatNumbers.forEach((seatNumber) => {
                    seats.push(Seat.create("Room 2", seatNumber));
                });
            }

            const booking : Booking = Booking.create(bookingId, movieId, roomId, input.startTime, input.standardVisitors, input.discountedVisitors, seats);
            await this._bookingRepository.save(booking);

            return "Booking with ID: " + booking.id.toString() + " has been saved.";
        });
    }
}