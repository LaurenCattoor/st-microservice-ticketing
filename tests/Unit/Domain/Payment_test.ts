import { assertEquals, assertThrows } from '@std/assert';
import { Payment } from 'Howestprime.Ticketing/Domain/mod.ts';
import { UUID } from '@domaincrafters/std';
import { PaymentId, PaymentStatus } from 'Howestprime.Ticketing/Domain/Ticketing/Payment.ts';

Deno.test("Creating a payment with valid parameters", () => {
    const paymentMethod = "Credit Card";
    const cardNumber = "1234567890123456";
    const expiryDate = "12/25"; 
    const cvv = "123";
    const orderId = UUID.create();
    const bookingId = UUID.create();
    const amount = 100;
    const status = PaymentStatus.Pending;
    const payment = Payment.create(
        PaymentId.create(),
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
    const invalidPaymentMethod = "";
    const error = assertThrows(() => {
        Payment.create(
            PaymentId.create(),
            invalidPaymentMethod,
            "1234567890123456",
            "12/25",
            "123",
            UUID.create(),
            UUID.create(),
            100,
            PaymentStatus.Pending
        );
    });
    assertEquals((error as Error).message, `Payment method must not be empty cannot be empty. Actual value: "${invalidPaymentMethod}".`);
});

Deno.test("Creating a payment with empty card number", () => {
    const invalidCardNumber = "";
    const error = assertThrows(() => {
        Payment.create(
            PaymentId.create(),
            "Credit Card",
            invalidCardNumber,
            "12/25",
            "123",
            UUID.create(),
            UUID.create(),
            100,
            PaymentStatus.Pending
        );
    });
    assertEquals((error as Error).message, `Card number must not be empty cannot be empty. Actual value: "${invalidCardNumber}".`);
});

Deno.test("Creating a payment with empty expiry date", () => {
    const invalidExpiryDate = "";
    const error = assertThrows(() => {
        Payment.create(
            PaymentId.create(),
            "Credit Card",
            "1234567890123456",
            invalidExpiryDate,
            "123",
            UUID.create(),
            UUID.create(),
            100,
            PaymentStatus.Pending
        );
    });
    assertEquals((error as Error).message, `Expiry date must not be empty cannot be empty. Actual value: "${invalidExpiryDate}".`);
});

Deno.test("Creating a payment with empty CVV", () => {
    const invalidCVV = "";
    const error = assertThrows(() => {
        Payment.create(
            PaymentId.create(),
            "Credit Card",
            "1234567890123456",
            "12/25",
            invalidCVV,
            UUID.create(),
            UUID.create(),
            100,
            PaymentStatus.Pending
        );
    });
    assertEquals((error as Error).message, `CVV must not be empty cannot be empty. Actual value: "${invalidCVV}".`);
});

Deno.test("Creating a payment with empty order ID", () => {
    const invalidOrderId = null as unknown as UUID;
    const error = assertThrows(() => {
        Payment.create(
            PaymentId.create(),
            "Credit Card",
            "1234567890123456",
            "12/25",
            "123",
            invalidOrderId,
            UUID.create(),
            100,
            PaymentStatus.Pending
        );
    });
    assertEquals((error as Error).message, `Order ID must not be null or undefined cannot be null or undefined. Actual value: ${invalidOrderId}.`);
});

Deno.test("Creating a payment with empty booking ID", () => {
    const invalidBookingId = null as unknown as UUID;
    const error = assertThrows(() => {
        Payment.create(
            PaymentId.create(),
            "Credit Card",
            "1234567890123456",
            "12/25",
            "123",
            UUID.create(),
            invalidBookingId,
            100,
            PaymentStatus.Pending
        );
    });
    assertEquals((error as Error).message, `Booking ID must not be null or undefined cannot be null or undefined. Actual value: ${invalidBookingId}.`);
});

Deno.test("Creating a payment with negative amount", () => {
    const error = assertThrows(() => {
        Payment.create(
            PaymentId.create(),
            "Credit Card",
            "1234567890123456",
            "12/25",
            "123",
            UUID.create(),
            UUID.create(),
            -100,
            PaymentStatus.Pending
        );
    });
    assertEquals((error as Error).message, `Amount must be a positive number cannot be negative. Actual value: -100.`);
});

Deno.test("Creating a payment with empty status", () => {
    const error = assertThrows(() => {
        Payment.create(
            PaymentId.create(),
            "Credit Card",
            "1234567890123456",
            "12/25",
            "123",
            UUID.create(),
            UUID.create(),
            100,
            undefined as unknown as PaymentStatus
        );
    });
    assertEquals((error as Error).message, `Status must not be empty cannot be null or undefined. Actual value: undefined.`);
});
