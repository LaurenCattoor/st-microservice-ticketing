import { UseCase } from '@domaincrafters/application';
import { GetOrderByIdData, GetOrderByIdQuery } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';

export interface GetOrderByIdInput {
    orderId: string;
}


export class GetOrderById implements UseCase<GetOrderByIdInput, GetOrderByIdData> {

    private readonly _query: GetOrderByIdQuery;

    constructor(query: GetOrderByIdQuery) {
        this._query = query;
    }

    async execute(input: GetOrderByIdInput): Promise<GetOrderByIdData> {
        return await this._query.fetch(input.orderId);
    }
    
}