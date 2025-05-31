import { Guard, UUID } from '@domaincrafters/std';
import { Entity, UUIDEntityId } from '@domaincrafters/domain';

export class PaymentId extends UUIDEntityId{
    private constructor(id?: string) {
        super(id);
    }

    static create(id?: string): PaymentId {
        return new PaymentId(id);
    }
}

export class Payment extends Entity {
    private readonly _paymentMethod: string;
    private readonly _cardNumber: string;
    private readonly _expiryDate: string;
    private readonly _cvv: string;
    private readonly _orderId: UUID;
    private readonly _bookingId: UUID;
    private readonly _amount: number;
    private readonly _status: PaymentStatus;

    private constructor(
        id: PaymentId,
        paymentMethod: string,
        cardNumber: string,
        expiryDate: string,
        cvv: string,
        orderId: UUID,
        bookingId: UUID,
        amount: number,
        status: PaymentStatus
    ) {
        super(id);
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
        id: PaymentId,
        paymentMethod: string,
        cardNumber: string,
        expiryDate: string,
        cvv: string,
        orderId: UUID,
        bookingId: UUID,
        amount: number,
        status: PaymentStatus
    ): Payment {
        const payment = new Payment(id, paymentMethod, cardNumber, expiryDate, cvv, orderId, bookingId, amount, status);
        payment.validateState();

        return payment;
    }

    validateState(): void {
        this.ensurePaymentMethodIsValid();
        this.ensureCardDetailsAreValid();
        this.ensureOrderIdIsValid();
        this.ensureBookingIdIsValid();
        this.ensureAmountIsValid();
        this.ensureStatusIsValid();
    }

    ensurePaymentMethodIsValid(): void {
        Guard.check(this._paymentMethod, 'Payment method must not be empty').againstEmpty();
    }

    ensureCardDetailsAreValid(): void {
        Guard.check(this._cardNumber, 'Card number must not be empty').againstEmpty();
        Guard.check(this._expiryDate, 'Expiry date must not be empty').againstEmpty();
        Guard.check(this._cvv, 'CVV must not be empty').againstEmpty();
    }

    ensureOrderIdIsValid(): void {
        Guard.check(this._orderId, 'Order ID must not be null or undefined').againstNullOrUndefined();
    }

    ensureBookingIdIsValid(): void {
        Guard.check(this._bookingId, 'Booking ID must not be null or undefined').againstNullOrUndefined();
    }

    ensureAmountIsValid(): void {
        Guard.check(this._amount, 'Amount must be a positive number').againstNegative();
    }

    ensureStatusIsValid(): void {
        Guard.check(this._status, 'Status must not be empty').againstEmpty();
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
        return this._status.toString();
    }

}

export enum PaymentStatus {
    Pending = 'Pending',
    Success = 'Success',
    Failed = 'Failed',
}