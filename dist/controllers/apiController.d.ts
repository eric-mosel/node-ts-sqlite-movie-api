import { Database } from 'sqlite';
import type { Movie } from '../models/movieDB.ts';
import type { Rating } from '../models/ratingDB.ts';
export declare class MovieController {
    private movieDb;
    private ratingsDb;
    constructor(movieDb: Database, ratingsDb: Database);
    getAllMovies(pages: number, take: number): Promise<Movie[] | undefined>;
    getMovieById(movieId: number): Promise<Movie | undefined>;
    getMovieRatingsById(movieId: number): Promise<Rating[] | undefined>;
    getMoviesByReleaseDate(pages: number, take: number): Promise<Movie[] | undefined>;
}
//# sourceMappingURL=apiController.d.ts.map