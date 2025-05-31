import { RouterContext } from '@oak/oak';
import { RequestValidator, WebApiController, WebApiResult } from 'Howestprime.Ticketing/Infrastructure/WebApi/Shared/mod.ts';
import { PayOrderInput, PayOrderOutput } from '../../../Application/mod.ts';
import { UseCase } from '@domaincrafters/application';
import { WebApiRequest } from '../Shared/WebApiRequest.ts';
import { Guard } from '@domaincrafters/std';



export interface PayOrderBody {
    paymentMethod: string;
    cardNumber: string;
    expiryDate: string;
    cvv: string;
}

export class PayOrderController implements WebApiController {
    private readonly _payOrder: UseCase<PayOrderInput, PayOrderOutput>;

    constructor(payOrder: UseCase<PayOrderInput, PayOrderOutput>) {
        this._payOrder = payOrder;
    }

    async handle(ctx: RouterContext<string>): Promise<void> {
        const request: WebApiRequest = await WebApiRequest.create(ctx, this.validateRequest);

        const payOrderBody: PayOrderBody = await request.body<PayOrderBody>();

        if (payOrderBody.paymentMethod == 'bankcard') {
            payOrderBody.cvv = 'none';
        }

        const input: PayOrderInput = {
            orderId: request.parameter('orderId'),
            paymentMethod: payOrderBody.paymentMethod,
            cardNumber: payOrderBody.cardNumber,
            expiryDate: payOrderBody.expiryDate,
            cvv: payOrderBody.cvv
        };

        const output: PayOrderOutput = await this._payOrder.execute(input);

        if( output.confirmationMessage === 'Failed' ) {
            ctx.response.status = 400;
            ctx.response.body = { error: 'Payment failed. Please try again.' };
            return;
        }

        WebApiResult.created(ctx, output.confirmationMessage);
    }

    private async validateRequest(ctx: RouterContext<string>): Promise<void> {
        const body: PayOrderBody = await ctx.request.body.json() as PayOrderBody;

        RequestValidator
            .create([
                () => Guard.check(body.paymentMethod).againstEmpty(),
                () => Guard.check(body.cardNumber).againstEmpty(),
                () => Guard.check(body.expiryDate).againstEmpty(),
                
            ])
            .onValidationFailure('Invalid request')
            .validate();
    }
}