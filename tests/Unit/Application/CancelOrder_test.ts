import { Customer, Movie, MovieId, Order, OrderStatus, PaymentStatus, Seat, Ticket, TicketId } from 'Howestprime.Ticketing/Domain/mod.ts';
import { UUID } from '@domaincrafters/std';
import { MockOrderRepository, MockUnitOfWork } from '../Shared/mod.ts';
import { CancelOrder } from 'Howestprime.Ticketing/Application/mod.ts';
import { assertEquals, assertRejects } from '@std/assert';

Deno.test("CancelOrder", async () => {
    const bookingId = UUID.create();
        const customer = Customer.create("Mr.", "John", "Doe", "john.doe@example.com");
        const ticketId1 = TicketId.create();
        const ticketId2 = TicketId.create();
        const movieId = MovieId.create();
        const movie = Movie.create(movieId, "Test Movie", 120, ["Action"], "poster.jpg");
        const seat1 = Seat.create("Room 1", 1);
        const seat2 = Seat.create("Room 1", 2);
        const date = new Date('2025-06-03T15:00:00Z');
        const tickets = [Ticket.create(ticketId1, 12, movie, seat1, date), Ticket.create(ticketId2, 15, movie, seat2, date)];
        const status = OrderStatus.Open;
        const paymentStatus = PaymentStatus.Pending;
    
        const order = Order.create(bookingId, customer, tickets, status, paymentStatus);
        const orderId = order.id;
    
        const OrderRepository = new MockOrderRepository();
        OrderRepository.setByIdResult(order);

        const UnitOfWork = new MockUnitOfWork();

        const input = {
            orderId: orderId.toString(),
        };

        const usecase = new CancelOrder(
            OrderRepository,
            UnitOfWork
        );

        await usecase.execute(input);


        assertEquals(order.status, OrderStatus.Cancelled);
});        

Deno.test("CancelOrder throws if order is not open", async () => {
    const bookingId = UUID.create();
    const customer = Customer.create("Mr.", "Jane", "Smith", "jane.smith@example.com");
    const ticketId = TicketId.create();
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Blocked Movie", 90, ["Drama"], "poster.jpg");
    const seat = Seat.create("Room 2", 5);
    const date = new Date('2025-07-01T18:00:00Z');
    const ticket = Ticket.create(ticketId, 10, movie, seat, date);
    
    const status = OrderStatus.Closed;
    const paymentStatus = PaymentStatus.Success;

    const order = Order.create(bookingId, customer, [ticket], status, paymentStatus);
    const orderId = order.id;

    const OrderRepository = new MockOrderRepository();
    OrderRepository.setByIdResult(order);

    const UnitOfWork = new MockUnitOfWork();

    const input = {
        orderId: orderId.toString(),
    };

    const usecase = new CancelOrder(OrderRepository, UnitOfWork);

    await assertRejects(
        () => usecase.execute(input),
        Error,
        `Order with ID: ${orderId.toString()} is not open.`
    );
});