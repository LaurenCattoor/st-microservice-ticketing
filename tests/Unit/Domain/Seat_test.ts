import { Seat } from 'Howestprime.Ticketing/Domain/mod.ts';
import { assertEquals } from '@std/assert';

Deno.test("Seat: create with valid data", () => {
    const room = "Room 1";
    const seatNumber = 1;

    const seat = Seat.create(room, seatNumber);

    assertEquals(seat.room, room);
    assertEquals(seat.seat, seatNumber);
});

