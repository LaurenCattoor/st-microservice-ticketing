
import { OrderData } from '../mod.ts';

export interface GetOrderByIdData {
    orders: OrderData[];
}

export interface GetOrderByIdQuery {
    fetch(orderId: string): Promise<GetOrderByIdData>;
}