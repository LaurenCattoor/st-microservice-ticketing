import { UUID } from '@domaincrafters/std';
import { Booking, Seat } from 'Howestprime.Ticketing/Domain/mod.ts';
import { assertEquals, assertThrows } from '@std/assert';
import { BookingId } from 'Howestprime.Ticketing/Domain/Ticketing/Booking.ts';

Deno.test('Creating a booking with valid data returns a booking', () => {
    const movieId = UUID.create();
    const roomId = UUID.create();
    const bookingId = BookingId.create();
    const booking = Booking.create(
        bookingId,
        movieId,
        roomId,
        new Date(),
        2,
        1,
        [Seat.create("Room 1", 1), Seat.create("Room 1", 2)]
    );

    assertEquals(booking.movieId, movieId);
    assertEquals(booking.roomId, roomId);  
    assertEquals(booking.standardVisitors, 2);
    assertEquals(booking.discountedVisitors, 1);
    assertEquals(booking.seats.length, 2);
});

Deno.test('Creating a booking with null movieId throws an error', () => {
    const roomId = UUID.create();
    const bookingId = BookingId.create();
    const error = assertThrows(() => {
        Booking.create(
            bookingId,
            null as unknown as UUID, // Simulate an invalid UUID
            roomId,
            new Date(),
            2,
            1,
            [Seat.create("Room 1", 1), Seat.create("Room 1", 2)]
        );
    });
    assertEquals((error as Error).message, 'Movie ID must not be null Actual value: null.');
});

Deno.test('Creating a booking with null roomId throws an error', () => {
    const movieId = UUID.create();
    const bookingId = BookingId.create();
    const error = assertThrows(() => {
        Booking.create(
            bookingId,
            movieId,
            null as unknown as UUID, // Simulate an invalid UUID
            new Date(),
            2,
            1,
            [Seat.create("Room 1", 1), Seat.create("Room 1", 2)]
        );
    });
    assertEquals((error as Error).message, 'Room ID must not be null Actual value: null.');
});

Deno.test('Creating a booking with null startTime throws an error', () => {
    const movieId = UUID.create();
    const roomId = UUID.create();
    const bookingId = BookingId.create();
    const error = assertThrows(() => {
        Booking.create(
            bookingId,
            movieId,
            roomId,
            null as unknown as Date, // Simulate an invalid date
            2,
            1,
            [Seat.create("Room 1", 1), Seat.create("Room 1", 2)]
        );
    });
    assertEquals((error as Error).message, 'Start time must not be null Actual value: null.');
});

Deno.test('Creating a booking with 0 visitors throws an error', () => {
    const movieId = UUID.create();
    const roomId = UUID.create();
    const bookingId = BookingId.create();
    const error = assertThrows(() => {
        Booking.create(
            bookingId,
            movieId,
            roomId,
            new Date(),
            0,
            0,
            [Seat.create("Room 1", 1), Seat.create("Room 1", 2)]
        );
    });
    assertEquals((error as Error).message, 'Total visitors must be greater than zero Actual value: 0.');
});

Deno.test('Creating a booking with empty seats throws an error', () => {
    const movieId = UUID.create();
    const roomId = UUID.create();
    const bookingId = BookingId.create();
    const error = assertThrows(() => {
        Booking.create(
            bookingId,
            movieId,
            roomId,
            new Date(),
            2,
            1,
            []
        );
    });
    assertEquals((error as Error).message, 'Seats must not be empty Actual value: [].');
});

Deno.test('Creating a booking with invalid room throws an error', () => {
    const movieId = UUID.create();
    const roomId = UUID.create();
    const bookingId = BookingId.create();
    const invalidRoom = ""; 
    const error = assertThrows(() => {
        Booking.create(
            bookingId,
            movieId,
            roomId,
            new Date(),
            2,
            1,
            [Seat.create(invalidRoom, -1)] // Invalid Room
        );
    });
    assertEquals((error as Error).message, `Room must not be empty cannot be empty. Actual value: "${invalidRoom}".`);
});

Deno.test('Creating a booking with invalid seat throws an error', () => {
    const movieId = UUID.create();
    const roomId = UUID.create();
    const invalidSeat = -1;
    const error = assertThrows(() => {
        Booking.create(
            BookingId.create(),
            movieId,
            roomId,
            new Date(),
            2,
            1,
            [Seat.create("Room 1", invalidSeat)] // Invalid seat
        );
    });
    assertEquals((error as Error).message, `Seat number must be greater than 0 cannot be negative. Actual value: ${invalidSeat}.`);
});

    