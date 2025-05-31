import { PaymentRepository } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { Payment } from 'Howestprime.Ticketing/Domain/mod.ts';
import { DocumentMapper, MongoDbClient, MongoDbRepository } from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/Shared/mod.ts';

export class MongoDbPaymentRepository extends MongoDbRepository<Payment> implements PaymentRepository {
    constructor(
        client: MongoDbClient,
        documentMapper: DocumentMapper<Payment>,
    ) {
        super(client, 'payments', documentMapper);
    }
}