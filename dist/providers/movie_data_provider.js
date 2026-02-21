import { Database, Statement } from 'sqlite';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import { markAsUncloneable } from 'worker_threads';
export class MovieDataProvider {
    constructor() { }
    async getAllMovies(pages, take) {
        const { movieDb } = await this.initDb();
        const sql = 'SELECT * FROM movies ORDER BY title ASC LIMIT ? OFFSET ?';
        const row = await movieDb.all(sql, [take, pages * take]);
        row.forEach((movie) => {
            if (movie.budget) {
                movie.budget = this.formatToDollars(movie.budget);
            }
            if (movie.revenue) {
                movie.revenue = this.formatToDollars(movie.revenue);
            }
        });
        movieDb.close();
        return row;
    }
    async getMovieById(movieId) {
        const { movieDb } = await this.initDb();
        const sql = 'SELECT * FROM movies WHERE movieId = ?';
        const row = await movieDb.get(sql, [movieId]);
        if (row && row.budget) {
            row.budget = this.formatToDollars(row.budget);
        }
        if (row && row.revenue) {
            row.revenue = this.formatToDollars(row.revenue);
        }
        movieDb.close();
        return row;
    }
    async getMovieRatingsById(movieId) {
        const { ratingsDb } = await this.initDb();
        const sql = 'SELECT * FROM ratings WHERE movieId = ?';
        const row = await ratingsDb.all(sql, [movieId]);
        ratingsDb.close();
        return row;
    }
    async getMoviesByReleaseDate(pages, take) {
        const { movieDb } = await this.initDb();
        const sql = 'SELECT * FROM movies ORDER BY releaseDate DESC LIMIT ? OFFSET ?';
        const row = await movieDb.all(sql, [take, pages * take]);
        row.forEach((movie) => {
            if (movie.budget) {
                movie.budget = this.formatToDollars(movie.budget);
            }
            if (movie.revenue) {
                movie.revenue = this.formatToDollars(movie.revenue);
            }
        });
        movieDb.close();
        return row;
    }
    formatToDollars(amount) {
        const formatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        });
        return formatter.format(amount);
    }
    async initDb() {
        const movieDb = await open({
            filename: './db/movies.db',
            driver: sqlite3.Database,
        });
        const ratingsDb = await open({
            filename: './db/ratings.db',
            driver: sqlite3.Database,
        });
        return { movieDb, ratingsDb };
    }
}
//# sourceMappingURL=movie_data_provider.js.map