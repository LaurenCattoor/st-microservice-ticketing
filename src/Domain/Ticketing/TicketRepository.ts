import { Repository } from '@domaincrafters/domain';
import { Ticket } from '../mod.ts';

export interface TicketRepository extends Repository<Ticket> {}