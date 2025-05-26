import { UUID } from '@domaincrafters/std';
import { Movie, Seat } from 'Howestprime.Ticketing/Domain/mod.ts';

export interface TicketData {
    id: UUID;
    price : number;
    movie: Movie;
    seat: Seat;
    date: Date;
    type: string;
}