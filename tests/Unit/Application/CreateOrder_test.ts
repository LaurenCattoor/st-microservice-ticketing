import { assertEquals } from "@std/assert/equals";
import { CreateOrder } from "Howestprime.Ticketing/Application/Ticketing/Order/CreateOrder.ts";
import { Booking, BookingId, Customer, Movie, MovieId, Seat } from "Howestprime.Ticketing/Domain/mod.ts";
import { UUID } from '@domaincrafters/std';
import { MockUnitOfWork, MockBookingRepository, MockMovieRepository, MockOrderRepository, MockTicketRepository } from 'Howestprime.Ticketing/tests/Unit/Shared/mod.ts';


Deno.test("Usecase: CreateOrder with valid data works", async () => {
    // Arrange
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

    // Mock repositories
    const bookingRepo = new MockBookingRepository();
    bookingRepo.setByIdResult(booking);

    const movieRepo = new MockMovieRepository();
    movieRepo.setByIdResult(movie);

    const orderRepo = new MockOrderRepository();
    const ticketRepo = new MockTicketRepository();
    const mockUnitOfWork = new MockUnitOfWork();

    // Usecase input
    const input = {
        bookingId: bookingId.toString(),
        salution: customer.salutation,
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

    // Act
    await usecase.execute(input);

    // Assert
    
    const savedOrder = orderRepo.getOrderFromCall(0);
    assertEquals(savedOrder.bookingId.toString(), bookingId.toString());
    assertEquals(savedOrder.customer.firstName, "John");
    assertEquals(savedOrder.tickets.length, 3); // 2 standaard + 1 korting
    assertEquals(savedOrder.price > 0, true);
});