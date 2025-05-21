import { OrderRepository } from '../../../../Application/Contracts/mod.ts';
import { Order } from '../../../../Domain/mod.ts';
import { DocumentMapper, MongoDbClient, MongoDbRepository } from '../Shared/mod.ts';

export class MongoDbOrderRepository extends MongoDbRepository<Order> implements OrderRepository {
    constructor(
        client: MongoDbClient,
        documentMapper: DocumentMapper<Order>,
    ) {
        super(client, 'orders', documentMapper);
    }
}