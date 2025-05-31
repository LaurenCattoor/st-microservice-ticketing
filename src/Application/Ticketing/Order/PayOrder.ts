import { UseCase } from '@domaincrafters/application';
import { OrderRepository, PaymentRepository, PaymentService, UnitOfWork } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { Order, OrderId, OrderStatus, Payment, PaymentId, PaymentStatus } from 'Howestprime.Ticketing/Domain/mod.ts';
import { UUID } from '@domaincrafters/std';

export interface PayOrderInput {
    orderId: string;
    paymentMethod: string;
    cardNumber: string;
    expiryDate: string;
    cvv: string;
}

export interface PayOrderOutput {
    confirmationMessage: string;
}

export class PayOrder implements UseCase<PayOrderInput, PayOrderOutput> {
    private readonly _paymentRepository: PaymentRepository;
    private readonly _orderRepository: OrderRepository;
    private readonly _unitOfWork: UnitOfWork;
    private readonly _paymentService: PaymentService

    constructor(
        paymentRepository: PaymentRepository,
        orderRepository: OrderRepository,
        unitOfWork: UnitOfWork,
        paymentService: PaymentService
    ) {
        this._paymentRepository = paymentRepository;
        this._orderRepository = orderRepository;
        this._unitOfWork = unitOfWork;
        this._paymentService = paymentService;
    }

    async execute(input: PayOrderInput): Promise<PayOrderOutput> {
        return await this._unitOfWork.do(async () => {
            const orderId = OrderId.create(input.orderId);

            const order: Order = (await this._orderRepository.byId(orderId))
                .getOrThrow(`Order with ID: ${input.orderId} not found.`);

            if (order.status !== OrderStatus.Open) {
                throw new Error(`Order with ID: ${input.orderId} is not open.`);
            }

            const paymentResponse = await this._paymentService.pay(order.price);

            order.payOrder(paymentResponse.success)

            await this._orderRepository.save(order);

            const payment = Payment.create(
                PaymentId.create(paymentResponse.paymentId),
                input.paymentMethod,
                input.cardNumber,
                input.expiryDate,
                input.cvv,
                UUID.parse(order.id.value), 
                order.bookingId,
                order.price,
                paymentResponse.success ? PaymentStatus.Success : PaymentStatus.Failed
            );

            await this._paymentRepository.save(payment);

            return {
                confirmationMessage: paymentResponse.success
                    ? `Payment successful for order ${order.id.value}.`
                    : `Payment failed for order ${order.id.value}.`
            };

        });
    }
}