import { UseCase } from '@domaincrafters/application';

import { GetOrderByIdQuery, OrderData } from '../../Contracts/mod.ts';

export interface GetOrderByIdInput {
    orderId: string;
}


export class GetOrderById implements UseCase<GetOrderByIdInput, OrderData> {

    private readonly _query: GetOrderByIdQuery;

    constructor(query: GetOrderByIdQuery) {
        this._query = query;
    }

    async execute(input: GetOrderByIdInput): Promise<OrderData> {
        return await this._query.fetch(input.orderId);
    }
    
}