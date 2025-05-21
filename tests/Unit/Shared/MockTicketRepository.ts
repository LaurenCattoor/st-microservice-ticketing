import { assert } from '@std/assert';
import { Optional } from '@domaincrafters/std';
import { TicketRepository } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { Ticket, TicketId } from 'Howestprime.Ticketing/Domain/mod.ts';

export class MockTicketRepository implements TicketRepository {
    private readonly _saveParam: Map<string, Ticket> = new Map();
    private readonly _saveCalledTimes: Map<string, number> = new Map();
    private readonly _removeParam: Map<string, Ticket> = new Map();
    private readonly _removeCalledTimes: Map<string, number> = new Map();
    private readonly _byIdParam: string[] = [];
    private readonly _byIdCalledTimes: Map<string, number> = new Map();
    private _byIdResult: Ticket | undefined = undefined;

    async save(ticket: Ticket): Promise<void> {
        this._saveParam.set(ticket.id.toString(), ticket);
        this._saveCalledTimes.set(
            ticket.id.toString(),
            (this._saveCalledTimes.get(ticket.id.toString()) || 0) + 1,
        );
    }

    async remove(ticket: Ticket): Promise<void> {
        this._removeParam.set(ticket.id.toString(), ticket);
        this._removeCalledTimes.set(
            ticket.id.toString(),
            (this._removeCalledTimes.get(ticket.id.toString()) || 0) + 1,
        );
    }

    async byId(id: TicketId): Promise<Optional<Ticket>> {
        this._byIdParam.push(id.toString());
        this._byIdCalledTimes.set(id.toString(), (this._byIdCalledTimes.get(id.toString()) || 0) + 1);

        if (!this._byIdResult || !this._byIdResult.id.equals(id)) {
            return Optional.empty<Ticket>();
        }
        return Optional.of<Ticket>(this._byIdResult);
    }

    getTicketFromCall(index: number): Ticket {
        return Array.from(this._saveParam.values())[index]!;
    }

    setByIdResult(ticket: Ticket): void {
        this._byIdResult = ticket;
    }

    assertSaveCalledWith(ticket: Ticket, times: number): void {
        this.assertTicketEquals(this._saveParam.get(ticket.id.toString())!, ticket);
        assert(
            this._saveCalledTimes.get(ticket.id.toString()) === times,
            `Expected ${times} calls to save, but got ${this._saveCalledTimes.get(ticket.id.toString())}`,
        );
    }

    assertRemoveCalledWith(ticket: Ticket, times: number): void {
        this.assertTicketEquals(this._removeParam.get(ticket.id.toString())!, ticket);
        assert(
            this._removeCalledTimes.get(ticket.id.toString()) === times,
            `Expected ${times} calls to remove, but got ${this._removeCalledTimes.get(ticket.id.toString())}`,
        );
    }

    assertByIdCalledWith(id: TicketId, times: number): void {
        assert(
            this._byIdParam.filter((param) => param === id.toString()).length > 0,
            `Expected byId to be called with ${id.toString()}, but got ${this._byIdParam[0]}`,
        );
        assert(
            this._byIdCalledTimes.get(id.toString()) === times,
            `Expected ${times} calls to byId, but got ${this._byIdCalledTimes.get(id.toString())}`,
        );
    }

    private assertTicketEquals(ticket1: Ticket, ticket2: Ticket): void {
        assert(ticket1.id.equals(ticket2.id), `Expected ${ticket1.id} to be equal to ${ticket2.id}`);
        assert(ticket1.price === ticket2.price, `Expected price to be equal`);
        assert(ticket1.movie.id.equals(ticket2.movie.id), `Expected movieId to be equal`);
        assert(JSON.stringify(ticket1.seat) === JSON.stringify(ticket2.seat), `Expected seat to be equal`);
        assert(ticket1.date.getTime() === ticket2.date.getTime(), `Expected date to be equal`);
    }
}