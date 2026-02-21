import { Database, Statement } from 'sqlite';
import type { Movie } from '../models/movie_db.js';
import type { Rating } from '../models/rating_db.js';
import { MovieDataProvider } from '../providers/movie_data_provider.js';

export class MovieController {
  constructor() {}

    async getAllMovies(pages: number, take: number): Promise<Movie[] | undefined> {
      const movieDataProvider = new MovieDataProvider();
      let row = await movieDataProvider.getAllMovies(pages, take) ;

      return row as Movie[] | undefined;
    }
 
  async getMovieById(movieId: number): Promise<Movie | undefined> {

      const movieDataProvider = new MovieDataProvider();
      let row = await movieDataProvider.getMovieById(movieId);

      return row as Movie | undefined;
  }

  async getMovieRatingsById(movieId: number): Promise<Rating[] | undefined> {

      const movieDataProvider = new MovieDataProvider();
      let row = await movieDataProvider.getMovieRatingsById(movieId);

      return row as Rating[] | undefined;
  }

  async getMoviesByReleaseDate(pages: number, take: number): Promise<Movie[] | undefined> {

      const movieDataProvider = new MovieDataProvider();
      let row = await movieDataProvider.getMoviesByReleaseDate(pages, take);

      return row as Movie[] | undefined;
  }

  private formatToDollars(amount: number): string {
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    });

    return formatter.format(amount);
  }
}


