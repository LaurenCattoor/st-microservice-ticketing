import { UseCase } from '@domaincrafters/application';
import { ReleaseTicketsInput } from '../../../Application/mod.ts';
import { RequestValidator, WebApiController, WebApiRequest, WebApiResult } from '../Shared/mod.ts';
import { RouterContext } from '@oak/oak';
import { Guard } from '@domaincrafters/std';
import { OrderData } from '../../../Application/Contracts/mod.ts';
import { Order } from '../mod.ts';

export class ReleaseTicketsController implements WebApiController {
    private readonly _releaseTickets: UseCase<ReleaseTicketsInput, OrderData>;

    constructor(releaseTickets: UseCase<ReleaseTicketsInput, OrderData>) {
        this._releaseTickets = releaseTickets;
    }

    async handle(ctx: RouterContext<string>): Promise<void> {
        const request: WebApiRequest = await WebApiRequest.create(ctx, this.validateRequest);

        const input: ReleaseTicketsInput = {
            orderId: request.parameter('orderId'),
        };

        const data : OrderData = await this._releaseTickets.execute(input);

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

    private buildResponse(data: OrderData): Order {
        if (!data) {
            throw new Error("Order not found.");
        }
        return {
            id: data.id.toString(),
            bookingId: data.bookingId.toString(),
            customer: {
                salutation: data.customer.salutation,
                firstname: data.customer.firstName,
                lastname: data.customer.lastName,
                email: data.customer.email,
            },
            items: (data.tickets ?? []).map((item) => ({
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
            price: (data.tickets ?? []).reduce((sum, item) => sum + item.price, 0),
        };
    }
}