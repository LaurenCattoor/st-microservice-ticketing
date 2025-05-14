import { IllegalStateException } from '@domaincrafters/std';
import { ServiceProvider } from '@domaincrafters/di';
import { ConsumerContext } from 'Howestprime.Ticketing/Infrastructure/Messaging/LavinMQ/Shared/Amqp/mod.ts';

import {
    AmqpController,
    ControllerFactory,
} from 'Howestprime.Ticketing/Infrastructure/Messaging/LavinMQ/Shared/mod.ts';
import { SaveMovieController } from 'Howestprime.Ticketing/Infrastructure/Messaging/LavinMQ/mod.ts';
import { SaveMovie } from 'Howestprime.Ticketing/Application/mod.ts';
import { MovieRepository, UnitOfWork } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';

export class AmqpControllerFactory implements ControllerFactory {
    private readonly _serviceProvider: ServiceProvider;

    constructor(serviceProvider: ServiceProvider) {
        this._serviceProvider = serviceProvider;
    }

    async create(consumerContext: ConsumerContext): Promise<AmqpController<unknown>> {
        const operationId: string = consumerContext.operationId;

        switch (operationId) {
            case 'SaveMovieWhenMovieRegistered':
                return await this.createSaveMovieController();

            default:
                throw new IllegalStateException(`OperationID ${operationId} not found`);
        }
    }

    private async createSaveMovieController(): Promise<AmqpController<unknown>> {
        const movieRepository = (await this._serviceProvider.getService<MovieRepository>('mongoDbMovieRepository'))
            .getOrThrow();
        const unitOfWork = (await this._serviceProvider.getService<UnitOfWork>('mongoDbUnitOfWork')).value;

        const saveMovie: SaveMovie = new SaveMovie(
            movieRepository,
            unitOfWork,
        );

        return new SaveMovieController(
            saveMovie
        )
    }


}
