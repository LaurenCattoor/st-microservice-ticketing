import { GetOrderByIdData, GetOrderByIdQuery} from 'Howestprime.Ticketing/Application/Contracts/mod.ts';

export class MockGetOrderByIdQuery implements GetOrderByIdQuery {
    private readonly _orderData: GetOrderByIdData[];

    constructor(orderData: GetOrderByIdData) {
        this._orderData = [orderData];
    }

    fetch(orderId: string): Promise<GetOrderByIdData> {
        const orderData = this._orderData.find((data) =>
            data.orders.some((order) => order.id.toString() === orderId)
        );
        if (orderData) {
            return Promise.resolve(orderData);
        } else {
            return Promise.reject(new Error(`Order with ID ${orderId} not found`));
        }
    }
    
}