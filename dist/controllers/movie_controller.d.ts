import type { Movie } from '../models/movie_db.js';
import type { Rating } from '../models/rating_db.js';
export declare class MovieController {
    constructor();
    getAllMovies(pages: number, take: number): Promise<Movie[] | undefined>;
    getMovieById(movieId: number): Promise<Movie | undefined>;
    getMovieRatingsById(movieId: number): Promise<Rating[] | undefined>;
    getMoviesByReleaseDate(pages: number, take: number): Promise<Movie[] | undefined>;
    private formatToDollars;
}
//# sourceMappingURL=movie_controller.d.ts.map