import { DomainException, UUID } from '@domaincrafters/std';
import { Customer, Order, Seat, Ticket, MovieId, Movie, TicketId } from 'Howestprime.Ticketing/Domain/mod.ts';
import { assertEquals, assertThrows} from '@std/assert';

Deno.test("Creating an order with valid data", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@Howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const ticketId = TicketId.create();
    const date = new Date();
    const items = [Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 1), date), Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 2), date)];

    const order = Order.create(bookingId, customer, items, "Open", "Pending");

    assertEquals(order.bookingId, bookingId);
    assertEquals(order.customer, customer);
    assertEquals(order.tickets, items);
    assertEquals(order.price, 20);
    assertEquals(order.status, "Open");
    assertEquals(order.paymentStatus, "Pending");
});

Deno.test("Creating an order with null bookingId", () => {
    const bookingId = null as unknown as UUID;
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const ticketId = TicketId.create();
    const date = new Date();
    const items = [Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 1), date), Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 2), date)];

    assertThrows(() => {
        Order.create(bookingId, customer, items, "Open", "Pending");
    }, DomainException);
});

Deno.test("Creating an order with empty customer", () => {
    const bookingId = UUID.create();
    const customer = null as unknown as Customer;
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const date = new Date();
    const items = [Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 1), date), Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 2), date)];

    assertThrows(() => {
        Order.create(bookingId, customer, items, "Open", "Pending");
    }, DomainException);
});


Deno.test("Creating an order with invalid status", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const date = new Date();
    const items = [Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 1), date), Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 2), date)];
    const status = "";
    const paymentStatus = "Pending";

    assertThrows(() => {
        Order.create(bookingId, customer, items, status, paymentStatus);
    }, DomainException);
});

Deno.test("Creating an order with invalid payment status", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const date = new Date();
    const items = [Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 1), date), Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 2), date)];
    const status = "Open";
    const paymentStatus = "";
    

    assertThrows(() => {
        Order.create(bookingId, customer, items, status, paymentStatus);
    }, DomainException);

});

Deno.test("Creating an order with null customer", () => {
    const bookingId = UUID.create();
    const customer = null as unknown as Customer;
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const date = new Date();
    const items = [Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 1), date)];

    assertThrows(() => {
        Order.create(bookingId, customer, items, "Open", "Pending");
    }, DomainException, "customer cannot be null or undefined");
});

Deno.test("Creating an order with null bookingId", () => {
    const bookingId = null as unknown as UUID;
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const date = new Date();
    const items = [Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 1), date)];

    assertThrows(() => {
        Order.create(bookingId, customer, items, "Open", "Pending");
    }, DomainException, "bookingId cannot be null or undefined");
});

Deno.test("Creating an order with empty tickets", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@howest.be");

    assertThrows(() => {
        Order.create(bookingId, customer, [], "Open", "Pending");
    }, DomainException, "tickets cannot be empty");
});

Deno.test("Creating an order with empty status", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const date = new Date();
    const items = [Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 1), date)];
    const status = "";
    const paymentStatus = "Pending";

    assertThrows(() => {
        Order.create(bookingId, customer, items, status, paymentStatus);
    }, DomainException, "status cannot be empty");
});

Deno.test("Creating an order with empty payment status", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId,"Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const date = new Date();
    const items = [Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 1), date)];
    const status = "Open";
    const paymentStatus = "";

    assertThrows(() => {
        Order.create(bookingId, customer, items, status, paymentStatus);
    }, DomainException, "paymentStatus cannot be empty");
});