import { ServiceCollection, ServiceProvider } from '@domaincrafters/di';

import {
MongoDbClient,
    MongoDbServices,
} from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/Shared/mod.ts';
import { Config } from 'Howestprime.Ticketing/Infrastructure/Shared/mod.ts';
import { BookingDocumentMapper, MongoDbBookingRepository, MongoDbMovieRepository, MovieDocumentMapper } from 'Howestprime.Ticketing/Infrastructure/Persistence/MongoDb/mod.ts';


export class PersistenceModule {
    static add(serviceCollection: ServiceCollection, config: Config): void {
        MongoDbServices.add(config, serviceCollection);

        serviceCollection.addScoped(
            'mongoDbMovieRepository',
            async (serviceProvider: ServiceProvider) => {

                const mongoDbClient =  (await serviceProvider.getService<MongoDbClient>('mongoDbClient'))
                    .getOrThrow("MongoDB Client not found");

                const movieDocumentMapper = new MovieDocumentMapper();    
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
                return new MongoDbBookingRepository(
                    mongoDbClient,
                    bookingDocumentMapper
                )
            }
        );

        

    }
}
