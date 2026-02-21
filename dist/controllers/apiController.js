import { Database, Statement } from 'sqlite';
export class MovieController {
    movieDb;
    ratingsDb;
    constructor(movieDb, ratingsDb) {
        this.movieDb = movieDb;
        this.ratingsDb = ratingsDb;
    }
    async getAllMovies(pages, take) {
        const sql = 'SELECT * FROM movies ORDER BY title ASC LIMIT ? OFFSET ?';
        const row = await this.movieDb.all(sql, [take, pages * take]);
        return row;
    }
    async getMovieById(movieId) {
        const sql = 'SELECT * FROM movies WHERE movieId = ?';
        const row = await this.movieDb.get(sql, [movieId]);
        return row;
    }
    async getMovieRatingsById(movieId) {
        const sql = 'SELECT * FROM ratings WHERE movieId = ?';
        const row = await this.ratingsDb.all(sql, [movieId]);
        return row;
    }
    async getMoviesByReleaseDate(pages, take) {
        const sql = 'SELECT * FROM movies ORDER BY releaseDate DESC LIMIT ? OFFSET ?';
        const row = await this.movieDb.all(sql, [take, pages * take]);
        return row;
    }
}
//# sourceMappingURL=apiController.js.map