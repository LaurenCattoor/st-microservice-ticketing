import { UseCase } from '@domaincrafters/application';
import { BookingRepository, MovieRepository, OrderRepository, TicketRepository, UnitOfWork } from '../../Contracts/mod.ts';
import { BookingId, Customer, MovieId, Order } from '../../../Domain/mod.ts';
import { CreateTicketsFromBooking } from '../../../Domain/Ticketing/CreateTicketsFromBooking.ts';
import { UUID } from '@domaincrafters/std';


export interface CreateOrderInput {
    bookingId: string;
    salution: string;
    firstName: string;
    lastName: string;
    email: string;
    agreedToTerms: boolean;
}

export class CreateOrder implements UseCase<CreateOrderInput, string> {
    private readonly _bookingRepository: BookingRepository;
    private readonly _unitOfWork: UnitOfWork;
    private readonly _orderRepository: OrderRepository;
    private readonly _movieRepository: MovieRepository;
    private readonly _ticketRepository: TicketRepository;

    constructor(
        bookingRepository: BookingRepository,
        unitOfWork: UnitOfWork,
        orderRepository: OrderRepository,
        ticketRepository: TicketRepository,
        movieRepository: MovieRepository
    ) {
        this._bookingRepository = bookingRepository;
        this._unitOfWork = unitOfWork;
        this._orderRepository = orderRepository;
        this._ticketRepository = ticketRepository;
        this._movieRepository = movieRepository;
    }

    async execute(input: CreateOrderInput): Promise<string> {
        if (!input.agreedToTerms) {
            throw new Error('You must agree to the terms and conditions.');
        }
        return await this._unitOfWork.do(async () => {
            const bookingId = BookingId.create(input.bookingId);
            const optionalBooking = await this._bookingRepository.byId(bookingId);

            if (!optionalBooking) {
                throw new Error(`Booking with ID: ${input.bookingId} not found.`);
            }

            const booking = optionalBooking.value;
            console.log('Booking:', booking);
            const optionalMovie = await this._movieRepository.byId(MovieId.create(booking.movieId.toString()));

            if (!optionalMovie) {
                throw new Error(`Movie with ID: ${booking.movieId} not found.`);
            }

            const movie = optionalMovie.value;
            console.log('Movie:', movie);

            const tickets = CreateTicketsFromBooking.create().execute(booking, movie);

            const customer = Customer.create(
                input.salution,
                input.firstName,
                input.lastName,
                input.email
            );

            const order = Order.create(
                UUID.parse(input.bookingId),
                customer,
                tickets,
                'Pending',
                'Pending'
            );

            await this._orderRepository.save(order);
            for (const ticket of tickets) {
                await this._ticketRepository.save(ticket);
            }

            return `Order created for booking ID: ${input.bookingId}`;
        });
    }

}