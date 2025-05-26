import { TicketRepository } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { Ticket } from 'Howestprime.Ticketing/Domain/mod.ts';
import { DocumentMapper, MongoDbClient, MongoDbRepository } from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/Shared/mod.ts';

export class MongoDbTicketRepository extends MongoDbRepository<Ticket> implements TicketRepository {
    constructor(
        client: MongoDbClient,
        documentMapper: DocumentMapper<Ticket>,
    ) {
        super(client, 'tickets', documentMapper);
    }
}