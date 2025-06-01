import { IllegalStateException } from '@domaincrafters/std';
import {
    ControllerFactory,
    WebApiController,
} from 'Howestprime.Ticketing/Infrastructure/WebApi/Shared/mod.ts';

import { RouterContext } from '@oak/oak';

import { ServiceProvider } from '@domaincrafters/di';
import { BookingRepository, GetOrderByIdQuery, MovieRepository, OrderRepository, PaymentRepository, PaymentService, TicketRepository, UnitOfWork } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';

import { CreateOrderController, GetOrderByIdController, PayOrderController, ReleaseTicketsController } from 'Howestprime.Ticketing/Infrastructure/WebApi/mod.ts';
import { CreateOrder, GetOrderById, PayOrder, ReleaseTickets } from 'Howestprime.Ticketing/Application/mod.ts';

export class WebApiControllerFactory implements ControllerFactory {
    private readonly _serviceProvider: ServiceProvider;

    constructor(serviceProvider: ServiceProvider) {
        this._serviceProvider = serviceProvider;
    }

    async create(ctx: RouterContext<string>): Promise<WebApiController> {
        if (!ctx.routeName) {
            throw new IllegalStateException('Route name is not defined');
        }

        switch (ctx.routeName) {
            case CreateOrderController.name:
                return await this.createCreateOrderController();
            case GetOrderByIdController.name:
                return await this.createGetOrderByIdController();
            case PayOrderController.name:
                return await this.createPayOrderController();
            case ReleaseTicketsController.name:
                return await this.createReleaseTicketsController();  

            default:
                throw new IllegalStateException(
                    `Controller for route ${ctx.routeName} is not defined`,
                );
        }
    }

    private async createCreateOrderController()
    : Promise<CreateOrderController> {

        const unitOfWork: UnitOfWork = (await this._serviceProvider.getService<UnitOfWork>('mongoDbUnitOfWork')).value;
        const bookingRepository = (await this._serviceProvider.getService<BookingRepository>('mongoDbBookingRepository')).value;
        const orderRepository = (await this._serviceProvider.getService<OrderRepository>('mongoDbOrderRepository')).value;
        const ticketRepository = (await this._serviceProvider.getService<TicketRepository>('mongoDbTicketRepository')).value;
        const movieRepository = (await this._serviceProvider.getService<MovieRepository>('mongoDbMovieRepository')).value;

        const createOrder: CreateOrder = new CreateOrder(
            bookingRepository,
            unitOfWork,
            orderRepository,
            ticketRepository,
            movieRepository
        );


        return new CreateOrderController(
            createOrder
        );
    }

    private async createPayOrderController() : Promise<PayOrderController> {
        const unitOfWork: UnitOfWork = (await this._serviceProvider.getService<UnitOfWork>('mongoDbUnitOfWork')).value;
        const paymentRepository = (await this._serviceProvider.getService<PaymentRepository>('mongoDbPaymentRepository')).value;
        const orderRepository = (await this._serviceProvider.getService<OrderRepository>('mongoDbOrderRepository')).value;
        const paymentService = (await this._serviceProvider.getService<PaymentService>('paymentService')).value;

        const payOrder: PayOrder = new PayOrder(
            paymentRepository,
            orderRepository,
            unitOfWork,
            paymentService
        );

        return new PayOrderController(
            payOrder
        );
    }

    private async createGetOrderByIdController() : Promise<GetOrderByIdController> {
        const getOrderByIdQuery: GetOrderByIdQuery = (await this._serviceProvider.getService<GetOrderByIdQuery>('mongoDbGetOrderByOrderIdQuery'))
            .getOrThrow("OrderByIdQuery not found");
            
        const getOrderById: GetOrderById = new GetOrderById(
            getOrderByIdQuery
        );  
        
        return new GetOrderByIdController(
            getOrderById
        );
    }

    private async createReleaseTicketsController() : Promise<ReleaseTicketsController> {
        const orderRepository = (await this._serviceProvider.getService<OrderRepository>('mongoDbOrderRepository')).value;
        const movieRepository = (await this._serviceProvider.getService<MovieRepository>('mongoDbMovieRepository')).value;
        const unitOfWork: UnitOfWork = (await this._serviceProvider.getService<UnitOfWork>('mongoDbUnitOfWork')).value;

        const releaseTickets: ReleaseTickets = new ReleaseTickets(
            orderRepository,
            unitOfWork,
            movieRepository
        );

        return new ReleaseTicketsController(
            releaseTickets
        );
    }
}
