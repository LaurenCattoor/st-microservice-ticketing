import { UseCase } from '@domaincrafters/application';
import { CancelOrderInput } from '../../../../Application/mod.ts';
import { AmqpController } from '../Shared/mod.ts';
import { Guard } from '@domaincrafters/std';

export interface CancelOrderRequest {
  orderId: string;
}

export class CancelOrderController implements AmqpController<CancelOrderRequest> {
  private readonly cancelOrder: UseCase<CancelOrderInput, void>;

  constructor(cancelOrder: UseCase<CancelOrderInput, void>) {
    this.cancelOrder = cancelOrder;
  }

  async handle(request: CancelOrderRequest): Promise<void> {
    const input: CancelOrderInput = this.buildInput(request);
    await this.cancelOrder.execute(input);
  }

  private buildInput(request: CancelOrderRequest): CancelOrderInput {
    Guard.check(request.orderId).againstEmpty("Order ID cannot be empty");

    return {
      orderId: request.orderId,
    };
  }
}