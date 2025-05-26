import { Guard } from '@domaincrafters/std';

export class Seat {
    private readonly _room : string;
    private readonly _seat : number;

    private constructor(room: string, seat: number) {
        this._room = room;
        this._seat = seat;
    }

    static create(room: string, seat: number): Seat {
        const seatInstance = new Seat(room, seat);
        seatInstance.validateState();

        return seatInstance;
    }

    validateState(): void {
        this.ensureRoomIsValid();
        this.ensureSeatIsValid();
    }

    ensureRoomIsValid(): void {
        Guard.check(this._room, 'Room must not be empty').againstEmpty();
    }

    ensureSeatIsValid(): void {
        Guard.check(this._seat, 'Seat number must be greater than 0').againstNegative();
    }

    get room(): string {
        return this._room;
    }

    get seat(): number {
        return this._seat;
    }
}