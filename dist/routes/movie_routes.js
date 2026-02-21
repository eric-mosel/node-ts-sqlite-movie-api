import express, {} from 'express';
import { MovieController } from '../controllers/movie_controller.js';
export const movieRouter = express.Router();
const movieController = new MovieController();
movieRouter.get('/movieAPI/:page', async (req, res) => {
    if (typeof req.params.page !== 'string') {
        res.status(400).send('Invalid page');
        return;
    }
    const page = parseInt(req.params.page, 10);
    const movie = await movieController.getAllMovies(page, 50);
    res.json({ ...movie });
});
movieRouter.get('/movieAPI/detail/:id', async (req, res) => {
    if (typeof req.params.id !== 'string') {
        res.status(400).send('Invalid id');
        return;
    }
    const movieId = parseInt(req.params.id, 10);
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
    res.json({ ...(movie ?? {}), ratings: rating });
});
movieRouter.get('/movieAPI/year/:page', async (req, res) => {
    if (typeof req.params.page !== 'string') {
        res.status(400).send('Invalid page');
        return;
    }
    const page = parseInt(req.params.page, 10);
    const movie = await movieController.getMoviesByReleaseDate(page, 50);
    res.json({ ...(movie ?? []) });
});
//# sourceMappingURL=movie_routes.js.map