import { assert } from '@std/assert';
import { Optional } from '@domaincrafters/std';
import { PaymentRepository } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { Payment, PaymentId } from 'Howestprime.Ticketing/Domain/mod.ts';

export class MockPaymentRepository implements PaymentRepository {
    private readonly _saveParam: Map<string, Payment> = new Map();
    private readonly _saveCalledTimes: Map<string, number> = new Map();
    private readonly _removeParam: Map<string, Payment> = new Map();
    private readonly _removeCalledTimes: Map<string, number> = new Map();
    private readonly _byIdParam: string[] = [];
    private readonly _byIdCalledTimes: Map<string, number> = new Map();
    private _byIdResult: Payment | undefined = undefined;

    async save(payment: Payment): Promise<void> {
        this._saveParam.set(payment.id.toString(), payment);
        this._saveCalledTimes.set(
            payment.id.toString(),
            (this._saveCalledTimes.get(payment.id.toString()) || 0) + 1,
        );
    }

    async remove(payment: Payment): Promise<void> {
        this._removeParam.set(payment.id.toString(), payment);
        this._removeCalledTimes.set(
            payment.id.toString(),
            (this._removeCalledTimes.get(payment.id.toString()) || 0) + 1,
        );
    }

    async byId(id: PaymentId): Promise<Optional<Payment>> {
        this._byIdParam.push(id.toString());
        this._byIdCalledTimes.set(id.toString(), (this._byIdCalledTimes.get(id.toString()) || 0) + 1);

        if (!this._byIdResult || !this._byIdResult.id.equals(id)) {
            return Optional.empty<Payment>();
        }
        return Optional.of<Payment>(this._byIdResult);
    }

    getPaymentFromCall(index: number): Payment {
        return Array.from(this._saveParam.values())[index]!;
    }

    setByIdResult(payment: Payment): void {
        this._byIdResult = payment;
    }

    assertSaveCalledWith(payment: Payment, times: number): void {
        this.assertPaymentEquals(this._saveParam.get(payment.id.toString())!, payment);
        assert(
            this._saveCalledTimes.get(payment.id.toString()) === times,
            `Expected ${times} calls to save, but got ${this._saveCalledTimes.get(payment.id.toString())}`,
        );
    }

    assertRemoveCalledWith(payment: Payment, times: number): void {
        this.assertPaymentEquals(this._removeParam.get(payment.id.toString())!, payment);
        assert(
            this._removeCalledTimes.get(payment.id.toString()) === times,
            `Expected ${times} calls to remove, but got ${this._removeCalledTimes.get(payment.id.toString())}`,
        );
    }

    assertByIdCalledWith(id: PaymentId, times: number): void {
        assert(
            this._byIdParam.filter((param) => param === id.toString()).length > 0,
            `Expected byId to be called with ${id.toString()}, but got ${this._byIdParam[0]}`,
        );
        assert(
            this._byIdCalledTimes.get(id.toString()) === times,
            `Expected ${times} calls to byId, but got ${this._byIdCalledTimes.get(id.toString())}`,
        );
    }

    private assertPaymentEquals(payment1: Payment, payment2: Payment): void {
        assert(payment1.id.equals(payment2.id), `Expected ${payment1.id} to be equal to ${payment2.id}`);
        assert(payment1.orderId.equals(payment2.orderId), `Expected orderId to be equal`);
        assert(payment1.bookingId.equals(payment2.bookingId), `Expected bookingId to be equal`);
        assert(payment1.amount === payment2.amount, `Expected amount to be equal`);
        assert(payment1.status === payment2.status, `Expected status to be equal`);
    }
}