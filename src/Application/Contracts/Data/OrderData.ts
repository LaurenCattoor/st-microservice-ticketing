import { UUID } from '@domaincrafters/std';
import { Customer } from '../../../Domain/mod.ts';
import { TicketData } from '../mod.ts';

export interface OrderData {
    id: UUID;
    bookingId: UUID;
    customer: Customer;
    tickets: TicketData[];
    price: number;
}