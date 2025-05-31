export type { UnitOfWork } from 'Howestprime.Ticketing/Application/Contracts/Ports/UnitOfWork.ts';

//REPOSITORIES
export type { MovieRepository } from 'Howestprime.Ticketing/Domain/Ticketing/MovieRepository.ts';
export type { BookingRepository } from 'Howestprime.Ticketing/Domain/Ticketing/BookingRepository.ts';
export type { OrderRepository } from 'Howestprime.Ticketing/Domain/Ticketing/OrderRepository.ts';   
export type { TicketRepository } from 'Howestprime.Ticketing/Domain/Ticketing/TicketRepository.ts';
export type { PaymentRepository } from 'Howestprime.Ticketing/Domain/Ticketing/PaymentRepository.ts';


// -- QUERIES --
export type { GetOrderByIdQuery} from 'Howestprime.Ticketing/Application/Contracts/Ports/GetOrderByIdQuery.ts';
export type { GetOrderByIdData } from 'Howestprime.Ticketing/Application/Contracts/Ports/GetOrderByIdQuery.ts';

export type {
    PaymentResponse,
    PaymentService,
} from 'Howestprime.Ticketing/Application/Contracts/Ports/PaymentService.ts';

// -- USECASE INPUT/OUTPUT --


export type {TicketData} from 'Howestprime.Ticketing/Application/Contracts/Data/TicketData.ts';
export type {OrderData} from 'Howestprime.Ticketing/Application/Contracts/Data/OrderData.ts';
