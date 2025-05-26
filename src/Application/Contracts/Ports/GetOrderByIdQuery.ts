import { OrderData } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';

export interface GetOrderByIdData {
    orders: OrderData[];
}

export interface GetOrderByIdQuery {
    fetch(orderId: string): Promise<GetOrderByIdData>;
}