import { UseCase } from '@domaincrafters/application';
import { MovieRepository, OrderRepository, UnitOfWork } from '../../Contracts/mod.ts';
import { MovieId, OrderId } from '../../../Domain/mod.ts';

export interface ReleaseTicketsInput {
    orderId: string;
}

export class ReleaseTickets implements UseCase<ReleaseTicketsInput, void> {
    private readonly _orderRepository: OrderRepository;
    private readonly _movieRepository: MovieRepository;
    private readonly _unitOfWork: UnitOfWork;

    constructor(orderRepository: OrderRepository, unitOfWork: UnitOfWork, movieRepository: MovieRepository) {
        this._orderRepository = orderRepository;
        this._unitOfWork = unitOfWork;
        this._movieRepository = movieRepository;
    }

    async execute(input: ReleaseTicketsInput): Promise<void> {
        return await this._unitOfWork.do(async () => {
            const orderId = OrderId.create(input.orderId);
            const order = (await this._orderRepository.byId(orderId))
                .getOrThrow(`Order with ID: ${input.orderId} not found.`);


            const ticket = order.tickets[0];
            if (!ticket || !ticket.movie) {
                throw new Error(`Order with ID: ${input.orderId} has a ticket with undefined movie.`);
            }
            const movieId = MovieId.create(ticket.movie.id?.toString());
            

            const movie = (await this._movieRepository.byId(movieId))
                .getOrThrow(`Movie with ID: ${ticket.movie.id} not found.`);

            order.releaseTickets(movie);
            await this._orderRepository.save(order);
        });
    }
}