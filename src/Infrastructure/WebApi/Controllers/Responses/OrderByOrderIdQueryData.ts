

export interface Order {
    id: string;
    bookingId: string;
    customer: Customer;
    items: Ticket[];
    price: number;

}

export interface Customer {
    salutation: string;
    firstName: string;
    lastName: string;
    email: string;
}

export interface Ticket {
    id: string;
    price : number;
    movie: Movie;
    seat: Seat;
    date: Date;
}

export interface Movie {
    id: string;
    title: string;
    duration: number;
    genres: string[];
    image: string;
}

export interface Seat {
    room: string;
    number: number;
}

