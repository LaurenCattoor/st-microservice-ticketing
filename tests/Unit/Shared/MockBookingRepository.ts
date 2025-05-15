import { assert } from '@std/assert';
import { Optional } from '@domaincrafters/std';
import { BookingRepository } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { Booking, BookingId } from 'Howestprime.Ticketing/Domain/mod.ts';

export class MockBookingRepository implements BookingRepository {
    private readonly _saveParam: Map<string, Booking> = new Map();
    private readonly _saveCalledTimes: Map<string, number> = new Map();
    private readonly _removeParam: Map<string, Booking> = new Map();
    private readonly _removeCalledTimes: Map<string, number> = new Map();
    private readonly _byIdParam: string[] = [];
    private readonly _byIdCalledTimes: Map<string, number> = new Map();
    private _byIdResult: Booking | undefined = undefined;

    async save(booking: Booking): Promise<void> {
        this._saveParam.set(booking.id.toString(), booking);
        this._saveCalledTimes.set(
            booking.id.toString(),
            (this._saveCalledTimes.get(booking.id.toString()) || 0) + 1,
        );
    }

    async remove(booking: Booking): Promise<void> {
        this._removeParam.set(booking.id.toString(), booking);
        this._removeCalledTimes.set(
            booking.id.toString(),
            (this._removeCalledTimes.get(booking.id.toString()) || 0) + 1,
        );
    }

    async byId(id: BookingId): Promise<Optional<Booking>> {
        this._byIdParam.push(id.toString());
        this._byIdCalledTimes.set(id.toString(), (this._byIdCalledTimes.get(id.toString()) || 0) + 1);

        if (!this._byIdResult || !this._byIdResult.id.equals(id)) {
            return Optional.empty<Booking>();
        }
        return Optional.of<Booking>(this._byIdResult);
    }

    getBookingFromCall(index: number): Booking {
        return Array.from(this._saveParam.values())[index]!;
    }

    setByIdResult(booking: Booking): void {
        this._byIdResult = booking;
    }

    assertSaveCalledWith(booking: Booking, times: number): void {
        this.assertBookingEquals(this._saveParam.get(booking.id.toString())!, booking);
        assert(
            this._saveCalledTimes.get(booking.id.toString()) === times,
            `Expected ${times} calls to save, but got ${this._saveCalledTimes.get(booking.id.toString())}`,
        );
    }

    assertRemoveCalledWith(booking: Booking, times: number): void {
        this.assertBookingEquals(this._removeParam.get(booking.id.toString())!, booking);
        assert(
            this._removeCalledTimes.get(booking.id.toString()) === times,
            `Expected ${times} calls to remove, but got ${this._removeCalledTimes.get(booking.id.toString())}`,
        );
    }

    assertByIdCalledWith(id: BookingId, times: number): void {
        assert(
            this._byIdParam.filter((param) => param === id.toString()).length > 0,
            `Expected byId to be called with ${id.toString()}, but got ${this._byIdParam[0]}`,
        );
        assert(
            this._byIdCalledTimes.get(id.toString()) === times,
            `Expected ${times} calls to byId, but got ${this._byIdCalledTimes.get(id.toString())}`,
        );
    }

    private assertBookingEquals(booking1: Booking, booking2: Booking): void {
        assert(booking1.id.equals(booking2.id), `Expected ${booking1.id} to be equal to ${booking2.id}`);
        assert(booking1.movieId.equals(booking2.movieId), `Expected ${booking1.movieId} to be equal to ${booking2.movieId}`);
        assert(booking1.roomId.equals(booking2.roomId), `Expected ${booking1.roomId} to be equal to ${booking2.roomId}`);
        assert(booking1.startTime.getTime() === booking2.startTime.getTime(), `Expected startTime to be equal`);
        assert(booking1.standardVisitors === booking2.standardVisitors, `Expected numberOfStandardSeats to be equal`);
        assert(booking1.discountedVisitors === booking2.discountedVisitors, `Expected numberOfDiscountSeats to be equal`);
        assert(JSON.stringify(booking1.seats) === JSON.stringify(booking2.seats), `Expected seats to be equal`);
    }
}