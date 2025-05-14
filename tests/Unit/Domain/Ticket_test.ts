import { Movie, MovieId, Seat, Ticket } from 'Howestprime.Ticketing/Domain/mod.ts';
import { assertEquals } from '@std/assert';

Deno.test("Creating a ticket with valid data", () => {
    const price = 10;
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const seat = Seat.create("Room 1", 1);
    const date = new Date();
    const ticket = Ticket.create(price, movie, seat, date);

    assertEquals(ticket.price, price);
    assertEquals(ticket.movie, movie);
    assertEquals(ticket.seat, seat);
    assertEquals(ticket.date, date);
});

