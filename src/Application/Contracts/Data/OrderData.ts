import { UUID } from '@domaincrafters/std';
import { Customer } from 'Howestprime.Ticketing/Domain/mod.ts';
import { TicketData } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';

export interface OrderData {
    id: UUID;
    bookingId: UUID;
    customer: Customer;
    tickets: TicketData[];
    price: number;
}