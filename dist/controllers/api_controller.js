import { Database, Statement } from 'sqlite';
import { MovieDataProvider } from '../providers/movie_data_provider.js';
export class MovieController {
    movieDb;
    ratingsDb;
    constructor(movieDb, ratingsDb) {
        this.movieDb = movieDb;
        this.ratingsDb = ratingsDb;
    }
    async getAllMovies(pages, take) {
        const movieDataProvider = new MovieDataProvider();
        let row = await movieDataProvider.getAllMovies(pages, take);
        return row;
    }
    async getMovieById(movieId) {
        const movieDataProvider = new MovieDataProvider();
        let row = await movieDataProvider.getMovieById(movieId);
        return row;
    }
    async getMovieRatingsById(movieId) {
        const movieDataProvider = new MovieDataProvider();
        let row = await movieDataProvider.getMovieRatingsById(movieId);
        return row;
    }
    async getMoviesByReleaseDate(pages, take) {
        const movieDataProvider = new MovieDataProvider();
        let row = await movieDataProvider.getMoviesByReleaseDate(pages, take);
        return row;
    }
    formatToDollars(amount) {
        const formatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        });
        return formatter.format(amount);
    }
}
//# sourceMappingURL=api_controller.js.map