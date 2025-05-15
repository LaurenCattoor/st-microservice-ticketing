import { MockBookingRepository, MockUnitOfWork } from 'Howestprime.Ticketing/tests/Unit/Shared/mod.ts';
import { SaveOpenedBooking } from 'Howestprime.Ticketing/Application/mod.ts';
import { UUID } from '@domaincrafters/std';
import { Seat } from 'Howestprime.Ticketing/Domain/Ticketing/Seat.ts';
import { Booking } from 'Howestprime.Ticketing/Domain/mod.ts';

Deno.test('Use case: SaveOpenedBooking with valid data works', async () => {
    // Arrange
    const bookingRepository = new MockBookingRepository();
    const unitOfWork = new MockUnitOfWork();

    const usecase = new SaveOpenedBooking(bookingRepository, unitOfWork);
    const Seats : Seat[] = [Seat.create("Room 1", 1), Seat.create("Room 1", 2), Seat.create("Room 1", 3)];
    const input = {
        bookingId: UUID.create().toString(),
        movieId: UUID.create().toString(),
        roomId: UUID.create().toString(),
        startTime: new Date(),
        numberOfStandardSeats: 2,
        numberOfDiscountSeats: 1,
        seats: Seats
    };

    // Act
    await usecase.execute(input);

    // Assert
    const expectedBooking : Booking = bookingRepository.getBookingFromCall(0);
    bookingRepository.assertSaveCalledWith(expectedBooking, 1);
});