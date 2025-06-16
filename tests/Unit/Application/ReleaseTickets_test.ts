import { UUID } from '@domaincrafters/std';
import {
    Customer,
    Movie,
    MovieId,
    Order,
    OrderStatus,
    PaymentStatus,
    Seat,
    Ticket,
    TicketId,
} from 'Howestprime.Ticketing/Domain/mod.ts';
import { assertEquals } from '@std/assert/equals';
import { MockMovieRepository, MockOrderRepository, MockUnitOfWork } from '../Shared/mod.ts';
import { ReleaseTickets } from 'Howestprime.Ticketing/Application/mod.ts';

Deno.test("ReleaseTickets - successfully releases tickets", async () => {
    // 1. Setup data
    const bookingId = UUID.create();
    const customer = Customer.create("Ms.", "Alice", "Example", "alice@example.com");
    const ticketId = TicketId.create();
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Release Me", 100, ["Drama"], "release.jpg");
    const seat = Seat.create("Room 1", 10);
    const date = new Date('2025-07-05T20:00:00Z');
    const ticket = Ticket.create(ticketId, 12, movie, seat, date);

    const order = Order.create(bookingId, customer, [ticket], OrderStatus.Open, PaymentStatus.Pending);

    // 2. Mocks
    const orderRepo = new MockOrderRepository();
    orderRepo.setByIdResult(order);

    const movieRepo = new MockMovieRepository();
    movieRepo.setByIdResult(movie);

    const unitOfWork = new MockUnitOfWork();

    // 3. UseCase
    const usecase = new ReleaseTickets(orderRepo, unitOfWork, movieRepo);

    const input = { orderId: order.id.toString() };
    const result = await usecase.execute(input);

    // 4. Assertions
    assertEquals(result.id.toString(), order.id.toString());
    assertEquals(result.bookingId.toString(), order.bookingId.toString());
    assertEquals(result.customer.email, "alice@example.com");
    assertEquals(result.tickets.length, 1);

});