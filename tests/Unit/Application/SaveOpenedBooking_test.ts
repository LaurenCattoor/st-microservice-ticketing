import { MockBookingRepository, MockUnitOfWork } from 'Howestprime.Ticketing/tests/Unit/Shared/mod.ts';
import { SaveOpenedBooking } from 'Howestprime.Ticketing/Application/mod.ts';
import { UUID } from '@domaincrafters/std';
import { Booking } from 'Howestprime.Ticketing/Domain/mod.ts';

Deno.test('Use case: SaveOpenedBooking with valid data works for Room 1', async () => {
    // Arrange
    const bookingRepository = new MockBookingRepository();
    const unitOfWork = new MockUnitOfWork();

    const usecase = new SaveOpenedBooking(bookingRepository, unitOfWork);
    const seatNumbers : number[] = [1,2,3];
    const input = {
        bookingId: UUID.create().toString(),
        movieId: UUID.create().toString(),
        roomId: "f38145ab-9f1e-4778-90f4-b911fb5e15a7",
        startTime: new Date(),
        numberOfStandardSeats: 2,
        numberOfDiscountSeats: 1,
        seatNumbers: seatNumbers
    };

    // Act
    await usecase.execute(input);

    // Assert
    const expectedBooking : Booking = bookingRepository.getBookingFromCall(0);
    bookingRepository.assertSaveCalledWith(expectedBooking, 1);
});

Deno.test('Use case: SaveOpenedBooking with valid data works for Room 2', async () => {
    // Arrange
    const bookingRepository = new MockBookingRepository();
    const unitOfWork = new MockUnitOfWork();

    const usecase = new SaveOpenedBooking(bookingRepository, unitOfWork);
    const seatNumbers : number[] = [1,2,3];
    const input = {
        bookingId: UUID.create().toString(),
        movieId: UUID.create().toString(),
        roomId: "45bfe58a-c9ba-44b6-911e-c1387f6e1ace",
        startTime: new Date(),
        numberOfStandardSeats: 2,
        numberOfDiscountSeats: 1,
        seatNumbers: seatNumbers
    };

    // Act
    await usecase.execute(input);

    // Assert
    const expectedBooking : Booking = bookingRepository.getBookingFromCall(0);
    bookingRepository.assertSaveCalledWith(expectedBooking, 1);
});