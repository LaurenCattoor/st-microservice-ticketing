import { SaveMovie } from 'Howestprime.Ticketing/Application/mod.ts';
import { MockMovieRepository, MockUnitOfWork, MockUUIDOutputPort } from 'Howestprime.Ticketing/tests/Unit/Shared/mod.ts';
import { Movie} from 'Howestprime.Ticketing/Domain/mod.ts';
import { assertEquals } from '@std/assert/equals';
import { UUID } from '@domaincrafters/std';

Deno.test('Use case: SaveMovie with valid data works', async () => {
    // Arrange
    const movieRepository = new MockMovieRepository();
    const outputPort : MockUUIDOutputPort = new MockUUIDOutputPort();
    const unitOfWork = new MockUnitOfWork();

    const usecase = new SaveMovie(movieRepository, outputPort, unitOfWork);
    const input = {
        movieId: UUID.create().toString(),
        title: 'Inception',
        duration: 148,
        genres: ['Action', 'Sci-Fi'],
        posterImage: 'http://example.com/poster.jpg'
    };

    // Act
    await usecase.execute(input);

    // Assert
    const expectedMovie : Movie = movieRepository.getMovieFromCall(0);
    movieRepository.assertSaveCalledWith(expectedMovie, 1);
    assertEquals(input.title, expectedMovie.title);
    assertEquals(input.duration, expectedMovie.duration);
    assertEquals(input.genres, expectedMovie.genres);
    assertEquals(input.posterImage, expectedMovie.poster);
    outputPort.assertPresentCalledWith(expectedMovie.id);
});