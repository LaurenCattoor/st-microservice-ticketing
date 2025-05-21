import { GetOrderByIdQuery, OrderData } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';

export class MockGetOrderByIdQuery implements GetOrderByIdQuery {
    private readonly _orderData: OrderData[];

    constructor(orderData: OrderData[]) {
        this._orderData = orderData;
    }
    
    fetch(orderId: string): Promise<OrderData> {
        const order = this._orderData.find(order => order.id.toString() === orderId);
        if (!order) {
            return Promise.reject(new Error('Order not found'));
        }
        return Promise.resolve(order);
    }
    
}