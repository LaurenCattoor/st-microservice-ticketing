import { OrderData } from '../mod.ts';



export interface GetOrderByIdQuery {
    fetch(orderId: string): Promise<OrderData>;
}