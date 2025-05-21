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
        if (this._room.length === 0) {
            throw new Error('Room must not be empty');
        }
        if (this._seat <= 0) {
            throw new Error('Seat number must be greater than 0');
        }
    }

    get room(): string {
        return this._room;
    }

    get seat(): number {
        return this._seat;
    }
}