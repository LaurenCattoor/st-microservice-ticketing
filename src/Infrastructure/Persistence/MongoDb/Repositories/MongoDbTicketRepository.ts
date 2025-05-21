import { TicketRepository } from '../../../../Application/Contracts/mod.ts';
import { Ticket } from '../../../../Domain/mod.ts';
import { DocumentMapper, MongoDbClient, MongoDbRepository } from '../Shared/mod.ts';

export class MongoDbTicketRepository extends MongoDbRepository<Ticket> implements TicketRepository {
    constructor(
        client: MongoDbClient,
        documentMapper: DocumentMapper<Ticket>,
    ) {
        super(client, 'tickets', documentMapper);
    }
}