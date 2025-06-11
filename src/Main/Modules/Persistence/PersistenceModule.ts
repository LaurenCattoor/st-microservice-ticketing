import { ServiceCollection, ServiceProvider } from '@domaincrafters/di';

import {
MongoDbClient,
    MongoDbServices,
} from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/Shared/mod.ts';
import { Config } from 'Howestprime.Ticketing/Infrastructure/Shared/mod.ts';
import { BookingDocumentMapper, MongoDbBookingRepository, MongoDbGetOrderByOrderIdQuery, MongoDbMovieRepository, MongoDbOrderRepository, MongoDbPaymentRepository, MongoDbTicketRepository, MovieDocumentMapper, OrderDocumentMapper, PaymentDocumentMapper, TicketDocumentMapper } from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/mod.ts';


export class PersistenceModule {
    static add(serviceCollection: ServiceCollection, config: Config): void {
        MongoDbServices.add(config, serviceCollection);

        serviceCollection.addScoped(
            'mongoDbMovieRepository',
            async (serviceProvider: ServiceProvider) => {

                const mongoDbClient =  (await serviceProvider.getService<MongoDbClient>('mongoDbClient'))
                    .getOrThrow("MongoDB Client not found");

                const movieDocumentMapper = new MovieDocumentMapper();    

                await mongoDbClient.createCollection('movies');

                return new MongoDbMovieRepository(
                    mongoDbClient,
                    movieDocumentMapper
                )
            }
        );

        serviceCollection.addScoped(
            'mongoDbBookingRepository',
            async (serviceProvider: ServiceProvider) => {

                const mongoDbClient =  (await serviceProvider.getService<MongoDbClient>('mongoDbClient'))
                    .getOrThrow("MongoDB Client not found");

                const bookingDocumentMapper = new BookingDocumentMapper();   
                
                await mongoDbClient.createCollection('bookings');
                
                return new MongoDbBookingRepository(
                    mongoDbClient,
                    bookingDocumentMapper
                )
            }
        );

        serviceCollection.addScoped(
            'mongoDbOrderRepository',
            async (serviceProvider: ServiceProvider) => {

                const mongoDbClient =  (await serviceProvider.getService<MongoDbClient>('mongoDbClient'))
                    .getOrThrow("MongoDB Client not found");

                const orderDocumentMapper = new OrderDocumentMapper(); 
                
                await mongoDbClient.createCollection('orders');

                return new MongoDbOrderRepository(
                    mongoDbClient,
                    orderDocumentMapper
                )
            }
        );

        serviceCollection.addScoped(
            'mongoDbTicketRepository',
            async (serviceProvider: ServiceProvider) => {

                const mongoDbClient =  (await serviceProvider.getService<MongoDbClient>('mongoDbClient'))
                    .getOrThrow("MongoDB Client not found");

                const ticketDocumentMapper = new TicketDocumentMapper();    

                await mongoDbClient.createCollection('tickets');

                return new MongoDbTicketRepository(
                    mongoDbClient,
                    ticketDocumentMapper
                )
            }
        );

        serviceCollection.addScoped(
            'mongoDbPaymentRepository',
            async (serviceProvider: ServiceProvider) => {

                const mongoDbClient =  (await serviceProvider.getService<MongoDbClient>('mongoDbClient'))
                    .getOrThrow("MongoDB Client not found");

                const paymentDocumentMapper = new PaymentDocumentMapper(); 
                
                await mongoDbClient.createCollection('payments');
                
                return new MongoDbPaymentRepository(
                    mongoDbClient,
                    paymentDocumentMapper
                )
            }
        );

        serviceCollection.addScoped(
            'mongoDbGetOrderByOrderIdQuery',
            async (_serviceProvider: ServiceProvider) => {
                const mongoDbClient: MongoDbClient =
                    (await _serviceProvider.getService<MongoDbClient>('mongoDbClient')).value;

                return new MongoDbGetOrderByOrderIdQuery(mongoDbClient);
            },
        );

    }
}
