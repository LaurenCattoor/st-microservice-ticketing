import { UUID } from '@domaincrafters/std';

export class Payment {
    private readonly _paymentMethod: string;
    private readonly _cardNumber: string;
    private readonly _expiryDate: string;
    private readonly _cvv: string;
    private readonly _orderId: UUID;
    private readonly _bookingId: UUID;
    private readonly _amount: number;
    private readonly _status: string;

    private constructor(
        paymentMethod: string,
        cardNumber: string,
        expiryDate: string,
        cvv: string,
        orderId: UUID,
        bookingId: UUID,
        amount: number,
        status: string
    ) {
        this._paymentMethod = paymentMethod;
        this._cardNumber = cardNumber;
        this._expiryDate = expiryDate;
        this._cvv = cvv;
        this._orderId = orderId;
        this._bookingId = bookingId;
        this._amount = amount;
        this._status = status;
    }

    static create(
        paymentMethod: string,
        cardNumber: string,
        expiryDate: string,
        cvv: string,
        orderId: UUID,
        bookingId: UUID,
        amount: number,
        status: string
    ): Payment {
        const payment = new Payment(paymentMethod, cardNumber, expiryDate, cvv, orderId, bookingId, amount, status);
        payment.validateState();

        return payment;
    }

    validateState(): void {
        if (this._paymentMethod.length === 0) {
            throw new Error('Payment method must not be empty');
        }
        if (this._cardNumber.length === 0) {
            throw new Error('Card number must not be empty');
        }
        if (this._expiryDate.length === 0) {
            throw new Error('Expiry date must not be empty');
        }
        if (this._cvv.length === 0) {
            throw new Error('CVV must not be empty');
        }
        if (this._orderId === null) {
            throw new Error('Order ID must not be null');
        }
        if (this._bookingId === null) {
            throw new Error('Booking ID must not be null');
        }
        if (this._amount <= 0) {
            throw new Error('Amount must be greater than 0');
        }
        if (this._status.length === 0) {
            throw new Error('Status must not be empty');
        }
    }

    get paymentMethod(): string {
        return this._paymentMethod;
    }

    get cardNumber(): string {
        return this._cardNumber;
    }

    get expiryDate(): string {
        return this._expiryDate;
    }

    get cvv(): string {
        return this._cvv;
    }

    get orderId(): UUID {
        return this._orderId;
    }

    get bookingId(): UUID {
        return this._bookingId;
    }

    get amount(): number {
        return this._amount;
    }
    get status(): string {
        return this._status;
    }

}
