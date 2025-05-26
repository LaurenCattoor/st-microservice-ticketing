import { RouterContext } from '@oak/oak';
import { RequestValidator, WebApiController, WebApiRequest, WebApiResult } from 'Howestprime.Ticketing/Infrastructure/WebApi/Shared/mod.ts';
import { UseCase } from '@domaincrafters/application';
import { Guard } from '@domaincrafters/std';
import { CreateOrderInput } from 'Howestprime.Ticketing/Application/mod.ts';

export interface CreateOrderBody {
    bookingId: string;
    customer: {
        salutation: string;
        firstName: string;
        lastName: string;
        email: string;
    };
    agreed: boolean;
}

export class CreateOrderController implements WebApiController{
    private readonly _createOrder: UseCase<CreateOrderInput, string>;

    constructor(createOrder: UseCase<CreateOrderInput, string>) {
        this._createOrder = createOrder;
    }

    async handle(ctx: RouterContext<string>): Promise<void> {
        const request: WebApiRequest = await WebApiRequest.create(ctx, this.validateRequest);

        const createOrderBody: CreateOrderBody =  await request.body<CreateOrderBody>();

        const createOrderInput: CreateOrderInput = {
            bookingId: createOrderBody.bookingId,
            salutation: createOrderBody.customer.salutation,
            firstName: createOrderBody.customer.firstName,
            lastName: createOrderBody.customer.lastName,
            email: createOrderBody.customer.email,
            agreedToTerms: createOrderBody.agreed,
        }

        const orderId: string = await this._createOrder.execute(createOrderInput);

        WebApiResult.created(ctx, `orders/${orderId}`);
    }

    private async validateRequest(ctx: RouterContext<string>): Promise<void> {
        const body: CreateOrderBody = await ctx.request.body.json() as CreateOrderBody;

        RequestValidator
            .create([
                () => Guard.check(body.bookingId).againstEmpty(),
                () => Guard.check(body.customer.salutation).againstEmpty(),
                () => Guard.check(body.customer.firstName).againstEmpty(),
                () => Guard.check(body.customer.lastName).againstEmpty(),
                () => Guard.check(body.customer.email).againstEmpty(),
                () => Guard.check(body.agreed).againstNullOrUndefined(),
            ])
            .onValidationFailure('Invalid request')
            .validate();
    }
}

