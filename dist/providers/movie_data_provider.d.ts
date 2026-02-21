import type { Movie } from '../models/movie_db.js';
import type { Rating } from '../models/rating_db.js';
export declare class MovieDataProvider {
    constructor();
    getAllMovies(pages: number, take: number): Promise<Movie[] | undefined>;
    getMovieById(movieId: number): Promise<Movie | undefined>;
    getMovieRatingsById(movieId: number): Promise<Rating[] | undefined>;
    getMoviesByReleaseDate(pages: number, take: number): Promise<Movie[] | undefined>;
    private formatToDollars;
    private initDb;
}
//# sourceMappingURL=movie_data_provider.d.ts.map