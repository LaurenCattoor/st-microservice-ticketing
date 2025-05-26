import { assertEquals } from "@std/assert/equals";
import { CreateTicketsFromBooking } from "Howestprime.Ticketing/Domain/Ticketing/CreateTicketsFromBooking.ts";
import { Booking, BookingId, Movie, MovieId, Seat } from 'Howestprime.Ticketing/Domain/mod.ts';
import { UUID } from '@domaincrafters/std';

Deno.test("CreateTicketsFromBooking", () => {
    const bookingId = BookingId.create();
    const movieId = UUID.create();
    const roomId = UUID.create();
    const booking = Booking.create(
        bookingId,
        movieId,
        roomId,
        new Date(),
        2,
        1,
        [Seat.create("Room 1", 1), Seat.create("Room 1", 2), Seat.create("Room 1", 3)]
    );

    const title = "This is a test movie";
    const duration = 120;
    const genres = ["Action", "Drama"];
    const posterUrl = "https://example.com/poster.jpg";

    const movie = Movie.create(MovieId.create(movieId.toString()), title, duration, genres, posterUrl);

    const tickets = CreateTicketsFromBooking.create().execute(booking, movie);

    assertEquals(tickets.length, 3);
});