import { UseCase } from '@domaincrafters/application';
import { OrderRepository, UnitOfWork } from '../../Contracts/mod.ts';
import { Order, OrderId, OrderStatus } from '../../../Domain/mod.ts';

export interface CancelOrderInput {
    orderId: string;
}

export class CancelOrder implements UseCase<CancelOrderInput, void> {
    private readonly _orderRepository: OrderRepository;
    private readonly _unitOfWork: UnitOfWork;

    constructor(orderRepository: OrderRepository, unitOfWork: UnitOfWork) {
        this._orderRepository = orderRepository;
        this._unitOfWork = unitOfWork;
    }

    async execute(input: CancelOrderInput): Promise<void> {
        return await this._unitOfWork.do(async () => {
            console.log("Ik ben in de CancelOrder UseCase");
            const orderId = OrderId.create(input.orderId);

            const order: Order = (await this._orderRepository.byId(orderId))
                .getOrThrow(`Order with ID: ${input.orderId} not found.`);

            if (order.status !== OrderStatus.Open) {
                throw new Error(`Order with ID: ${input.orderId} is not open.`);
            }

            order.cancelOrder();

            await this._orderRepository.save(order);
        });
    }
}