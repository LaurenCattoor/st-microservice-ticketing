import { UseCase } from '@domaincrafters/application';
import { MovieRepository, OrderData, OrderRepository, UnitOfWork } from '../../Contracts/mod.ts';
import { MovieId, OrderId } from '../../../Domain/mod.ts';
import { UUID } from '@domaincrafters/std';

export interface ReleaseTicketsInput {
    orderId: string;
}

export class ReleaseTickets implements UseCase<ReleaseTicketsInput, OrderData> {
    private readonly _orderRepository: OrderRepository;
    private readonly _movieRepository: MovieRepository;
    private readonly _unitOfWork: UnitOfWork;

    constructor(orderRepository: OrderRepository, unitOfWork: UnitOfWork, movieRepository: MovieRepository) {
        this._orderRepository = orderRepository;
        this._unitOfWork = unitOfWork;
        this._movieRepository = movieRepository;
    }

    async execute(input: ReleaseTicketsInput): Promise<OrderData> {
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

            
            const orderData: OrderData = {
                id: UUID.parse(order.id.toString()),
                bookingId: UUID.parse(order.bookingId.toString()),
                customer: order.customer,
                tickets: order.tickets.map(ticket => ({
                    id: UUID.parse(ticket.id.toString()),
                    movieId: UUID.parse(ticket.movie.id.toString()),
                    seat: ticket.seat,
                    price: ticket.price,
                    movie: ticket.movie,
                    date: ticket.date,
                    type: ticket.price === 12 ? 'Standard' : 'Discounted',
                })),
                price: order.price
            };

            return orderData;
        });
    }
}