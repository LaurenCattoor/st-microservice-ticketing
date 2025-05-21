import { TicketData } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { UUID } from '@domaincrafters/std';
import { Customer, Movie, Seat} from 'Howestprime.Ticketing/Domain/mod.ts';
import { MovieId } from 'Howestprime.Ticketing/Domain/Ticketing/Movie.ts';
import { MockGetOrderByIdQuery } from 'Howestprime.Ticketing/tests/Unit/Shared/MockGetOrderByIdQuery.ts';
import { GetOrderById, GetOrderByIdInput } from 'Howestprime.Ticketing/Application/mod.ts';

import { assertEquals } from '@std/assert/equals';
import { GetOrderByIdData } from 'Howestprime.Ticketing/Application/Contracts/Ports/GetOrderByIdQuery.ts';


Deno.test("GetOrderById with valid data works", async () => {
    const orderId1 = UUID.create();
    const bookingId1 = UUID.create();
    const customer1 = Customer.create("Mr.", "John", "Doe", "john.doe@example.com");


    const ticketId1 = UUID.create();
    const price1 = 10;
    const movie = Movie.create(MovieId.create(), "Movie Title", 120, ["Action", "Drama"], "https://example.com/poster.jpg");
    const seat = Seat.create("Room 1", 1);
    const date = new Date();
    
    const ticketData1: TicketData = {
        id: ticketId1,
        price: price1,
        movie: movie,
        seat: seat,
        date: date,
        type: "Standard",
    }


    const orderData1: GetOrderByIdData = {
        orders: [{
            id: orderId1,
            bookingId: bookingId1,
            customer: customer1,
            tickets: [ticketData1],
            price: price1
        }]
    };

    const getOrderById: MockGetOrderByIdQuery = new MockGetOrderByIdQuery(orderData1);

    const usecase: GetOrderById = new GetOrderById(getOrderById);

    const input: GetOrderByIdInput = {orderId: orderId1.toString()};

    const result = await usecase.execute(input);

    assertEquals(result.orders?.[0]?.id!, orderData1.orders?.[0]?.id!);

});    