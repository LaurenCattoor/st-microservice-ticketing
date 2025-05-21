import { assert } from '@std/assert';
import { Optional } from '@domaincrafters/std';
import { OrderRepository } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { Order, OrderId } from 'Howestprime.Ticketing/Domain/mod.ts';

export class MockOrderRepository implements OrderRepository {
    private readonly _saveParam: Map<string, Order> = new Map();
    private readonly _saveCalledTimes: Map<string, number> = new Map();
    private readonly _removeParam: Map<string, Order> = new Map();
    private readonly _removeCalledTimes: Map<string, number> = new Map();
    private readonly _byIdParam: string[] = [];
    private readonly _byIdCalledTimes: Map<string, number> = new Map();
    private _byIdResult: Order | undefined = undefined;

    async save(order: Order): Promise<void> {
        this._saveParam.set(order.id.toString(), order);
        this._saveCalledTimes.set(
            order.id.toString(),
            (this._saveCalledTimes.get(order.id.toString()) || 0) + 1,
        );
    }

    async remove(order: Order): Promise<void> {
        this._removeParam.set(order.id.toString(), order);
        this._removeCalledTimes.set(
            order.id.toString(),
            (this._removeCalledTimes.get(order.id.toString()) || 0) + 1,
        );
    }

    async byId(id: OrderId): Promise<Optional<Order>> {
        this._byIdParam.push(id.toString());
        this._byIdCalledTimes.set(id.toString(), (this._byIdCalledTimes.get(id.toString()) || 0) + 1);

        if (!this._byIdResult || !this._byIdResult.id.equals(id)) {
            return Optional.empty<Order>();
        }
        return Optional.of<Order>(this._byIdResult);
    }

    getOrderFromCall(index: number): Order {
        return Array.from(this._saveParam.values())[index]!;
    }

    setByIdResult(order: Order): void {
        this._byIdResult = order;
    }

    assertSaveCalledWith(order: Order, times: number): void {
        this.assertOrderEquals(this._saveParam.get(order.id.toString())!, order);
        assert(
            this._saveCalledTimes.get(order.id.toString()) === times,
            `Expected ${times} calls to save, but got ${this._saveCalledTimes.get(order.id.toString())}`,
        );
    }

    assertRemoveCalledWith(order: Order, times: number): void {
        this.assertOrderEquals(this._removeParam.get(order.id.toString())!, order);
        assert(
            this._removeCalledTimes.get(order.id.toString()) === times,
            `Expected ${times} calls to remove, but got ${this._removeCalledTimes.get(order.id.toString())}`,
        );
    }

    assertByIdCalledWith(id: OrderId, times: number): void {
        assert(
            this._byIdParam.filter((param) => param === id.toString()).length > 0,
            `Expected byId to be called with ${id.toString()}, but got ${this._byIdParam[0]}`,
        );
        assert(
            this._byIdCalledTimes.get(id.toString()) === times,
            `Expected ${times} calls to byId, but got ${this._byIdCalledTimes.get(id.toString())}`,
        );
    }

    private assertOrderEquals(order1: Order, order2: Order): void {
        assert(order1.id.equals(order2.id), `Expected ${order1.id} to be equal to ${order2.id}`);
        assert(order1.bookingId.equals(order2.bookingId), `Expected bookingId to be equal`);
        assert(order1.customer.firstName === order2.customer.firstName, `Expected customer to be equal`);
        assert(order1.tickets.length === order2.tickets.length, `Expected items length to be equal`);
        assert(order1.price === order2.price, `Expected price to be equal`);
    }
}