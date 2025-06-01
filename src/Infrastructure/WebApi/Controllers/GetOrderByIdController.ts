import { RequestValidator, WebApiController, WebApiRequest, WebApiResult } from 'Howestprime.Ticketing/Infrastructure/WebApi/Shared/mod.ts';
import { RouterContext } from '@oak/oak';
import { GetOrderByIdInput } from 'Howestprime.Ticketing/Application/mod.ts';
import { GetOrderByIdData} from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { UseCase } from '@domaincrafters/application';
import { Guard } from '@domaincrafters/std';
import { Order} from 'Howestprime.Ticketing/Infrastructure/WebApi/Controllers/Responses/OrderByOrderIdQueryData.ts';

export class GetOrderByIdController implements WebApiController {
    private readonly _getOrderById: UseCase<GetOrderByIdInput, GetOrderByIdData>;

    constructor(getOrderById: UseCase<GetOrderByIdInput, GetOrderByIdData>) {
        this._getOrderById = getOrderById;
    }

    async handle(ctx: RouterContext<string>): Promise<void> {
        const request: WebApiRequest = await WebApiRequest.create(ctx, this.validateRequest);

        const input: GetOrderByIdInput = {
            orderId: request.parameter('orderId'),
        };

        const data: GetOrderByIdData = await this._getOrderById.execute(input);

        if(!data.orders || data.orders.length === 0) {
            ctx.response.status = 404;
            ctx.response.body = {
                message: "No orders found with the provided order ID.",
            };
            return;
        }

        WebApiResult.ok(ctx, this.buildResponse(data));
    }


    private validateRequest(ctx: RouterContext<string>): Promise<void> {
        RequestValidator
            .create([
                () => Guard.check(ctx.params.orderId).againstEmpty(),
            ])
            .onValidationFailure('BadRequest')
            .validate();

        return Promise.resolve();    
    }

    private buildResponse(data: GetOrderByIdData): Order {
        const order = data.orders[0];
        
        if (!order) {
            throw new Error("Order not found.");
        }
        return {
            id: order.id.toString(),
            bookingId: order.bookingId.toString(),
            customer: {
                salutation: order.customer.salutation,
                firstname: order.customer.firstName,
                lastname: order.customer.lastName,
                email: order.customer.email,
            },
            items: (order.tickets ?? []).map((item) => ({
                id: item.id.toString(),
                price: item.price,
                movie: {
                    id: item.movie.id.toString(),
                    title: item.movie.title,
                    duration: item.movie.duration,
                    image: item.movie.poster,
                    genres: item.movie.genre ?? [],
                },
                seat: {
                    room: item.seat.room,
                    number: item.seat.seat,
                },
                date: item.date,
            })),
            price: (order.tickets ?? []).reduce((sum, item) => sum + item.price, 0),
        };
    }
}