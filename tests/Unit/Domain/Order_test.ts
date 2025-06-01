import { DomainException, UUID } from '@domaincrafters/std';
import { Customer, Order, Seat, Ticket, MovieId, Movie, TicketId, OrderStatus, PaymentStatus } from 'Howestprime.Ticketing/Domain/mod.ts';
import { assertEquals, assertThrows} from '@std/assert';


Deno.test("Creating an order with valid data", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@Howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const ticketId = TicketId.create();
    const date = new Date();
    const items = [Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 1), date), Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 2), date)];

    const order = Order.create(bookingId, customer, items, OrderStatus.Open, PaymentStatus.Pending);

    assertEquals(order.bookingId, bookingId);
    assertEquals(order.customer, customer);
    assertEquals(order.tickets, items);
    assertEquals(order.price, 20);
    assertEquals(order.status, OrderStatus.Open);
    assertEquals(order.paymentStatus, PaymentStatus.Pending);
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
        Order.create(bookingId, customer, items, OrderStatus.Open, PaymentStatus.Pending);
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
        Order.create(bookingId, customer, items, OrderStatus.Open, PaymentStatus.Pending);
    }, DomainException);
});


Deno.test("Creating an order with invalid status", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const date = new Date();
    const items = [Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 1), date), Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 2), date)];
    const status = undefined as unknown as OrderStatus;
    const paymentStatus = PaymentStatus.Pending;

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
    const status = OrderStatus.Open;
    const paymentStatus = undefined as unknown as PaymentStatus;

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
        Order.create(bookingId, customer, items, OrderStatus.Open, PaymentStatus.Pending);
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
        Order.create(bookingId, customer, items, OrderStatus.Open, PaymentStatus.Pending);
    }, DomainException, "bookingId cannot be null or undefined");
});

Deno.test("Creating an order with empty tickets", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@howest.be");

    assertThrows(() => {
        Order.create(bookingId, customer, [], OrderStatus.Open, PaymentStatus.Pending);
    }, DomainException, "tickets cannot be empty");
});

Deno.test("Creating an order with empty status", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const date = new Date();
    const items = [Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 1), date)];
    const status = undefined as unknown as OrderStatus;
    const paymentStatus = PaymentStatus.Pending;

    assertThrows(() => {
        Order.create(bookingId, customer, items, status, paymentStatus);
    }, DomainException, "status cannot be null or undefined. Actual value: undefined.");
});

Deno.test("Creating an order with empty payment status", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId,"Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const date = new Date();
    const items = [Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 1), date)];
    const status = OrderStatus.Open;
    const paymentStatus = undefined as unknown as PaymentStatus;

    assertThrows(() => {
        Order.create(bookingId, customer, items, status, paymentStatus);
    }, DomainException, "paymentStatus cannot be null or undefined. Actual value: undefined.");
});

Deno.test("Pay a successful order", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@Howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const ticketId = TicketId.create();
    const date = new Date();
    const items = [Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 1), date), Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 2), date)];

    const order = Order.create(bookingId, customer, items, OrderStatus.Open, PaymentStatus.Pending);
    order.payOrder(true);

    assertEquals(order.bookingId, bookingId);
    assertEquals(order.customer, customer);
    assertEquals(order.tickets, items);
    assertEquals(order.price, 20);
    assertEquals(order.status, OrderStatus.Closed);
    assertEquals(order.paymentStatus, PaymentStatus.Success);
});


Deno.test("Pay an already paid order", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@Howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const ticketId = TicketId.create();
    const date = new Date();
    const items = [Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 1), date), Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 2), date)];

    const order = Order.create(bookingId, customer, items, OrderStatus.Closed, PaymentStatus.Success);
    
    assertThrows(() => {
        order.payOrder(true);  
    }
    , DomainException, 'Order is already paid.');
});

Deno.test("Pay an order with failed payment", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@Howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const ticketId = TicketId.create();
    const date = new Date();
    const items = [Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 1), date), Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 2), date)];

    const order = Order.create(bookingId, customer, items, OrderStatus.Open, PaymentStatus.Pending);
    order.payOrder(false);

    assertEquals(order.bookingId, bookingId);
    assertEquals(order.customer, customer);
    assertEquals(order.tickets, items);
    assertEquals(order.price, 20);
    assertEquals(order.status, OrderStatus.Open);
    assertEquals(order.paymentStatus, PaymentStatus.Failed);
});

Deno.test("Release tickets for a closed order", () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "John.Doe@Howest.be");
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const ticketId = TicketId.create();
    const date = new Date();
    const items = [Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 1), date), Ticket.create(ticketId, 10, movie, Seat.create("Room 1", 2), date)];

    const order = Order.create(bookingId, customer, items, OrderStatus.Closed, PaymentStatus.Success);
    assertThrows(() => {
        order.releaseTickets(movie);
    }, DomainException, 'Cannot release tickets for a closed order.');
}
);
