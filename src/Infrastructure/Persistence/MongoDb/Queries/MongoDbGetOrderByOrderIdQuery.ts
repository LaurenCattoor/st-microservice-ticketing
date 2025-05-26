import { Collection } from '@mongodb';
import { GetOrderByIdData, GetOrderByIdQuery, OrderData } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { MongoDbClient } from '../Shared/mod.ts';

export class MongoDbGetOrderByOrderIdQuery implements GetOrderByIdQuery {
    private readonly _orderCollection: Collection<OrderData>;

    constructor(mongoDbClient: MongoDbClient) {
        this._orderCollection = mongoDbClient.collection('orders');
    }

    async fetch(orderId: string): Promise<GetOrderByIdData> {
        const pipeline = [
            { $match: { id: orderId } },
            { $unwind: { path: '$tickets', preserveNullAndEmptyArrays: true } },
            // 1. Lookup naar bookings
            { $lookup: {
                from: 'bookings',
                localField: 'bookingId',
                foreignField: 'id',
                as: 'bookingData',
            }},
            { $unwind: { path: '$bookingData', preserveNullAndEmptyArrays: true } },
            // 2. Lookup naar movies via bookingData.movieId
            { $lookup: {
                from: 'movies',
                localField: 'bookingData.movieId',
                foreignField: 'id',
                as: 'movieData',
            }},
            { $unwind: { path: '$movieData', preserveNullAndEmptyArrays: true } },
            // Groepeer alles terug tot één order, push elke ticket als apart object
            { $group: {
                _id: '$id',
                id: { $first: '$id' },
                bookingId: { $first: '$bookingId' },
                customer: { $first: '$customer' },
                tickets: {
                    $push: {
                        id: '$tickets.id',
                        price: '$tickets.price',
                        seat: '$tickets.seat',
                        date: '$tickets.date',
                        movie: {
                            id: '$movieData.id',
                            title: '$movieData.title',
                            duration: '$movieData.duration',
                            genres: '$movieData.genres', // let op: in jouw data heet het veld genre, niet genres!
                            poster: '$movieData.poster',
                        },
                    },
                },
                price: { $sum: '$tickets.price' },
            }},
            { $project: { _id: 0, status: 0, paymentStatus: 0, paymentId: 0 } },
        ];

        return {
            orders: await this._orderCollection.aggregate<OrderData>(pipeline).toArray(),
        }
    }
}