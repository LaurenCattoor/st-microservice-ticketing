import { Customer, Movie, MovieId, Order, OrderStatus, PaymentStatus, Seat, Ticket, TicketId } from 'Howestprime.Ticketing/Domain/mod.ts';
import { NotFoundException, UUID } from '@domaincrafters/std';
import { MockOrderRepository, MockPaymentService, MockUnitOfWork, MockPaymentRepository } from 'Howestprime.Ticketing/tests/Unit/Shared/mod.ts';
import { PayOrder } from 'Howestprime.Ticketing/Application/mod.ts';
import { assertEquals, assertRejects} from '@std/assert';

Deno.test("PayOrder with valid input", async () => {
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

    const PaymentRepository = new MockPaymentRepository();
    const UnitOfWork = new MockUnitOfWork();
    const PaymentService = new MockPaymentService();

    const input = {
        orderId: orderId.toString(),
        paymentMethod: "CreditCard",
        cardNumber: "1234567890123456",
        expiryDate: "12/25",
        cvv: "123",
    };

    const usecase = new PayOrder(
        PaymentRepository,
        OrderRepository,
        UnitOfWork,
        PaymentService
    );

    const output = await usecase.execute(input);
    if (output.confirmationMessage === `Payment successful for order ${order.id.value}.`) {
        assertEquals(order.paymentStatus, PaymentStatus.Success);
        assertEquals(order.status, OrderStatus.Closed);
    } else if (output.confirmationMessage === `Payment failed for order ${order.id.value}.`) {
        assertEquals(order.paymentStatus, PaymentStatus.Failed);
        assertEquals(order.status, OrderStatus.Open);
    }

    const savedPayment = PaymentRepository.getPaymentFromCall(0);


    if (savedPayment) {
        assertEquals(savedPayment.orderId.toString(), orderId.toString());
        assertEquals(savedPayment.amount, 27);
        assertEquals(savedPayment.paymentMethod, "CreditCard");
        assertEquals(savedPayment.cardNumber, "1234567890123456");
        assertEquals(savedPayment.expiryDate, "12/25");

    }

});    


Deno.test("PayOrder when order is not found", async () => {
    const orderId = UUID.create();
    const ticketId1 = TicketId.create();
    const ticketId2 = TicketId.create();
    const movieId = MovieId.create();
    const movie = Movie.create(movieId, "Test Movie", 120, ["Action"], "poster.jpg");
    const seat1 = Seat.create("Room 1", 1);
    const seat2 = Seat.create("Room 1", 2);
    const date = new Date('2025-06-03T15:00:00Z');
    const tickets = [Ticket.create(ticketId1, 12, movie, seat1, date), Ticket.create(ticketId2, 15, movie, seat2, date)];
    const OrderRepository = new MockOrderRepository();
    const order = Order.create(
        orderId,
        Customer.create("Mr.", "Jane", "Doe", "jane.doe@example.com"),
        tickets,
        OrderStatus.Closed,
        PaymentStatus.Pending
    );
    OrderRepository.setByIdResult(order);

    const PaymentRepository = new MockPaymentRepository();
    const UnitOfWork = new MockUnitOfWork();
    const PaymentService = new MockPaymentService();

    const input = {
        orderId: orderId.toString(),
        paymentMethod: "CreditCard",
        cardNumber: "1234567890123456",
        expiryDate: "12/25",
        cvv: "123",
    };

    const usecase = new PayOrder(
        PaymentRepository,
        OrderRepository,
        UnitOfWork,
        PaymentService
    );


    await assertRejects(
        async () => {
            await usecase.execute(input);
        },
        NotFoundException,
        `Order with ID: ${orderId} not found.`
    );
});

