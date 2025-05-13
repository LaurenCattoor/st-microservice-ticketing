import { assertEquals, assertThrows } from '@std/assert';
import { Payment } from 'Howestprime.Ticketing/Domain/mod.ts';
import { UUID } from '@domaincrafters/std';

Deno.test("Creating a payment with valid parameters", () => {
    const paymentMethod = "Credit Card";
    const cardNumber = "1234567890123456";
    const expiryDate = "12/25"; 
    const cvv = "123";
    const orderId = UUID.create();
    const bookingId = UUID.create();
    const amount = 100;
    const status = "Pending";
    const payment = Payment.create(
        paymentMethod,
        cardNumber,
        expiryDate,
        cvv,
        orderId,
        bookingId,
        amount,
        status
    );

    assertEquals(payment.paymentMethod, paymentMethod);
    assertEquals(payment.cardNumber, cardNumber);
    assertEquals(payment.expiryDate, expiryDate);
    assertEquals(payment.cvv, cvv);
    assertEquals(payment.orderId, orderId);
    assertEquals(payment.amount, amount);
    assertEquals(payment.status, status);
    assertEquals(payment.bookingId, bookingId);
});

Deno.test("Creating a payment with empty payment method", () => {
    const error = assertThrows(() => {
        Payment.create(
            "",
            "1234567890123456",
            "12/25",
            "123",
            UUID.create(),
            UUID.create(),
            100,
            "Pending"
        );
    });
    assertEquals((error as Error).message, 'Payment method must not be empty');
});

Deno.test("Creating a payment with empty card number", () => {
    const error = assertThrows(() => {
        Payment.create(
            "Credit Card",
            "",
            "12/25",
            "123",
            UUID.create(),
            UUID.create(),
            100,
            "Pending"
        );
    });
    assertEquals((error as Error).message, 'Card number must not be empty');
});

Deno.test("Creating a payment with empty expiry date", () => {
    const error = assertThrows(() => {
        Payment.create(
            "Credit Card",
            "1234567890123456",
            "",
            "123",
            UUID.create(),
            UUID.create(),
            100,
            "Pending"
        );
    });
    assertEquals((error as Error).message, 'Expiry date must not be empty');
});

Deno.test("Creating a payment with empty CVV", () => {
    const error = assertThrows(() => {
        Payment.create(
            "Credit Card",
            "1234567890123456",
            "12/25",
            "",
            UUID.create(),
            UUID.create(),
            100,
            "Pending"
        );
    });
    assertEquals((error as Error).message, 'CVV must not be empty');
});

Deno.test("Creating a payment with empty order ID", () => {
    const error = assertThrows(() => {
        Payment.create(
            "Credit Card",
            "1234567890123456",
            "12/25",
            "123",
            null as unknown as UUID,
            UUID.create(),
            100,
            "Pending"
        );
    });
    assertEquals((error as Error).message, 'Order ID must not be null');
});

Deno.test("Creating a payment with empty booking ID", () => {
    const error = assertThrows(() => {
        Payment.create(
            "Credit Card",
            "1234567890123456",
            "12/25",
            "123",
            UUID.create(),
            null as unknown as UUID,
            100,
            "Pending"
        );
    });
    assertEquals((error as Error).message, 'Booking ID must not be null');
});

Deno.test("Creating a payment with negative amount", () => {
    const error = assertThrows(() => {
        Payment.create(
            "Credit Card",
            "1234567890123456",
            "12/25",
            "123",
            UUID.create(),
            UUID.create(),
            -100,
            "Pending"
        );
    });
    assertEquals((error as Error).message, 'Amount must be greater than 0');
});

Deno.test("Creating a payment with empty status", () => {
    const error = assertThrows(() => {
        Payment.create(
            "Credit Card",
            "1234567890123456",
            "12/25",
            "123",
            UUID.create(),
            UUID.create(),
            100,
            ""
        );
    });
    assertEquals((error as Error).message, 'Status must not be empty');
});
