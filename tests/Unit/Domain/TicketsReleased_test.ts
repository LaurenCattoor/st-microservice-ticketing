import { assertEquals } from '@std/assert/equals';
import { DomainEvent, DomainEventPublisher, DomainEventSubscriber } from 'Howestprime.Ticketing/Domain/Shared/mod.ts';
import { TicketsReleased } from 'Howestprime.Ticketing/Domain/Ticketing/TicketsReleased.ts';
import { Customer, Movie, MovieId, Ticket, TicketId } from 'Howestprime.Ticketing/Domain/mod.ts';
import { Seat } from 'Howestprime.Ticketing/Domain/Ticketing/Seat.ts';


class MockDomainEventSubscriber implements DomainEventSubscriber {
    public receivedEvents: DomainEvent[] = [];
    public interestedEvents: string[] = [];

    isSubscribedTo(event: DomainEvent): boolean {
        return this.interestedEvents.includes(event.eventName);
    }

    handleEvent(event: DomainEvent): void {
        this.receivedEvents.push(event);
    }

    assertEventReceived(event: DomainEvent): void {
        assertEquals(this.receivedEvents.find((e) => e === event), event);
    }

    assertEventNotReceived(event: DomainEvent): void {
        assertEquals(this.receivedEvents.find((e) => e === event), undefined);
    }

    setInterestedEvent(eventName: string): void {
        this.interestedEvents.push(eventName);
    }
}

Deno.test('Publishing TicketsReleased event notifies the correct subscribers', () => {
    // Arrange
    const domainEventPublisher: DomainEventPublisher = DomainEventPublisher.instance();
    const mockSubscriber: MockDomainEventSubscriber = new MockDomainEventSubscriber();
    const mockSubscriber2: MockDomainEventSubscriber = new MockDomainEventSubscriber();

    domainEventPublisher.addDomainEventSubscriber(mockSubscriber);

    // Maak een TicketsReleased event aan
    const customer = Customer.create("Mr.", "John", "Doe", "john@example.com");
    const movieId = MovieId.create();
    const title = "TEst Movie";
    const duration = 120;
    const genres = ["Action", "Drama"];
    const posterUrl = "https://example.com/poster.jpg";

    const movie = Movie.create(movieId, title, duration, genres, posterUrl);
    const ticket = Ticket.create(TicketId.create(), 10, movie, Seat.create("Room 1", 1), new Date());
    const ticketsReleased = TicketsReleased.create(
        "order-123",
        customer,
        movie,
        [ticket]
    );

    mockSubscriber.setInterestedEvent(ticketsReleased.eventName);

    // Act
    domainEventPublisher.publish(ticketsReleased);

    // Assert
    mockSubscriber.assertEventReceived(ticketsReleased);
    mockSubscriber2.assertEventNotReceived(ticketsReleased);
});