import express, {} from 'express';
import { MovieController } from '../controllers/apiController.js';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
const router = express.Router();
const movieDb = await open({
    filename: './db/movies.db',
    driver: sqlite3.Database,
});
const ratingsDb = await open({
    filename: './db/ratings.db',
    driver: sqlite3.Database,
});
router.get('/movieAPI/:page', async (req, res) => {
    if (typeof req.params.page !== 'string') {
        res.status(400).send('Invalid page');
        return;
    }
    const movieController = new MovieController(movieDb, ratingsDb);
    const page = parseInt(req.params.page, 10);
    const movie = await movieController.getAllMovies(page, 50);
    //const rating = await movieController.getMovieRatingsById(movieId);
    res.json({ ...movie });
});
router.get('/movieAPI/detail/:id', async (req, res) => {
    if (typeof req.params.id !== 'string') {
        res.status(400).send('Invalid id');
        return;
    }
    const movieId = parseInt(req.params.id, 10);
    const movieController = new MovieController(movieDb, ratingsDb);
    let promiseData;
    (function (promiseData) {
        promiseData[promiseData["movie"] = 0] = "movie";
        promiseData[promiseData["ratings"] = 1] = "ratings";
    })(promiseData || (promiseData = {}));
    let promises = [];
    promises[promiseData.movie] = movieController.getMovieById(movieId);
    promises[promiseData.ratings] = movieController.getMovieRatingsById(movieId);
    const data = await Promise.all(promises);
    const movie = data[promiseData.movie];
    const rating = data[promiseData.ratings];
    res.json({ ...movie, ratings: rating });
});
router.get('/movieAPI/year/:page', async (req, res) => {
    if (typeof req.params.page !== 'string') {
        res.status(400).send('Invalid page');
        return;
    }
    const movieController = new MovieController(movieDb, ratingsDb);
    const page = parseInt(req.params.page, 10);
    const movie = await movieController.getMoviesByReleaseDate(page, 50);
    res.json({ ...movie });
});
export default router;
//# sourceMappingURL=movieRoutes.js.map