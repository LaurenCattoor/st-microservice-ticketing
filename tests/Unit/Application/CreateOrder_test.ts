import { assertEquals } from "@std/assert/equals";
import { assertRejects } from "@std/assert/rejects";
import { CreateOrder } from "Howestprime.Ticketing/Application/Ticketing/Order/CreateOrder.ts";
import { Booking, BookingId, Customer, Movie, MovieId, Seat } from "Howestprime.Ticketing/Domain/mod.ts";
import { UUID } from '@domaincrafters/std';
import { MockUnitOfWork, MockBookingRepository, MockMovieRepository, MockOrderRepository, MockTicketRepository } from 'Howestprime.Ticketing/tests/Unit/Shared/mod.ts';

Deno.test("CreateOrder: met geldige data werkt", async () => {
    const bookingId = BookingId.create();
    const movieId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "john.doe@example.com");
    const seats = [Seat.create("Room 1", 1), Seat.create("Room 1", 2), Seat.create("Room 1", 3)];
    const room = UUID.parse("f38145ab-9f1e-4778-90f4-b911fb5e15a7");
    const startTime = new Date();
    const standardVisitors = 2;
    const discountedVisitors = 1;
    const booking = Booking.create(bookingId, movieId, room, startTime, standardVisitors, discountedVisitors, seats);
    const movie = Movie.create(MovieId.create(movieId.toString()), "Test Movie", 120, ["Action"], "poster.jpg");

    const bookingRepo = new MockBookingRepository();
    bookingRepo.setByIdResult(booking);
    const movieRepo = new MockMovieRepository();
    movieRepo.setByIdResult(movie);
    const orderRepo = new MockOrderRepository();
    const ticketRepo = new MockTicketRepository();
    const mockUnitOfWork = new MockUnitOfWork();

    const input = {
        bookingId: bookingId.toString(),
        salutation: customer.salutation, 
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        agreedToTerms: true,
    };

    const usecase = new CreateOrder(
        bookingRepo,
        mockUnitOfWork,
        orderRepo,
        ticketRepo,
        movieRepo
    );

    await usecase.execute(input);

    const savedOrder = orderRepo.getOrderFromCall(0);
    assertEquals(savedOrder.bookingId.toString(), bookingId.toString());
    assertEquals(savedOrder.customer.firstName, "John");
    assertEquals(savedOrder.tickets.length, 3); // 2 standaard + 1 korting
    assertEquals(savedOrder.price > 0, true);
});

Deno.test("CreateOrder with invalid bookingId", async () => {
    const bookingId = BookingId.create();
    const bookingId2 = BookingId.create();
    const movieId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "john.doe@example.com");
    const seats = [Seat.create("Room 1", 1), Seat.create("Room 1", 2), Seat.create("Room 1", 3)];
    const room = UUID.parse("f38145ab-9f1e-4778-90f4-b911fb5e15a7");
    const startTime = new Date();
    const standardVisitors = 2;
    const discountedVisitors = 1;
    const booking = Booking.create(bookingId, movieId, room, startTime, standardVisitors, discountedVisitors, seats);
    const movie = Movie.create(MovieId.create(movieId.toString()), "Test Movie", 120, ["Action"], "poster.jpg");
    const bookingRepo = new MockBookingRepository();
    bookingRepo.setByIdResult(booking);
    const movieRepo = new MockMovieRepository();
    movieRepo.setByIdResult(movie);
    const orderRepo = new MockOrderRepository();
    const ticketRepo = new MockTicketRepository();
    const mockUnitOfWork = new MockUnitOfWork();
    const input = {
        bookingId: bookingId2.toString(),
        salutation: customer.salutation,
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        agreedToTerms: true,
    };

    const usecase = new CreateOrder(
        bookingRepo,
        mockUnitOfWork,
        orderRepo,
        ticketRepo,
        movieRepo
    );

    await assertRejects(
        async () => await usecase.execute(input),
        Error,
        `Booking with ID: ${bookingId2.toString()} not found.`
    );
});

Deno.test("CreateOrder with invalid movieId", async () => {
    const bookingId = BookingId.create();
    const movieId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "john.doe@example.com");
    const seats = [Seat.create("Room 1", 1), Seat.create("Room 1", 2), Seat.create("Room 1", 3)];
    const room = UUID.parse("f38145ab-9f1e-4778-90f4-b911fb5e15a7");
    const startTime = new Date();
    const standardVisitors = 2;
    const discountedVisitors = 1;
    const booking = Booking.create(bookingId, movieId, room, startTime, standardVisitors, discountedVisitors, seats);

    const bookingRepo = new MockBookingRepository();
    bookingRepo.setByIdResult(booking);
    const movieRepo = new MockMovieRepository(); // geen movie gezet!
    const orderRepo = new MockOrderRepository();
    const ticketRepo = new MockTicketRepository();
    const mockUnitOfWork = new MockUnitOfWork();

    const input = {
        bookingId: bookingId.toString(),
        salutation: customer.salutation,
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        agreedToTerms: true,
    };

    const usecase = new CreateOrder(
        bookingRepo,
        mockUnitOfWork,
        orderRepo,
        ticketRepo,
        movieRepo
    );

    await assertRejects(
        async () => await usecase.execute(input),
        Error,
        `Movie with ID: ${movieId.toString()} not found.`
    );
});

Deno.test("CreateOrder without agreedToTerms", async () => {
    const bookingId = BookingId.create();
    const movieId = UUID.create();
    const customer = Customer.create("Mr.", "John", "Doe", "john.doe@example.com");
    const seats = [Seat.create("Room 1", 1), Seat.create("Room 1", 2), Seat.create("Room 1", 3)];
    const room = UUID.parse("f38145ab-9f1e-4778-90f4-b911fb5e15a7");
    const startTime = new Date();
    const standardVisitors = 2;
    const discountedVisitors = 1;
    const booking = Booking.create(bookingId, movieId, room, startTime, standardVisitors, discountedVisitors, seats);
    const movie = Movie.create(MovieId.create(movieId.toString()), "Test Movie", 120, ["Action"], "poster.jpg");
    const bookingRepo = new MockBookingRepository();
    bookingRepo.setByIdResult(booking);
    const movieRepo = new MockMovieRepository();
    movieRepo.setByIdResult(movie);
    const orderRepo = new MockOrderRepository();
    const ticketRepo = new MockTicketRepository();
    const mockUnitOfWork = new MockUnitOfWork();

    const input = {
        bookingId: bookingId.toString(),
        salutation: customer.salutation,
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        agreedToTerms: false,
    };

    const usecase = new CreateOrder(
        bookingRepo,
        mockUnitOfWork,
        orderRepo,
        ticketRepo,
        movieRepo
    );

    await assertRejects(
        async () => await usecase.execute(input),
        Error,
        "You must agree to the terms"
    );
});

