import express, { type Request, type Response } from 'express';
import { MovieController } from '../controllers/movie_controller.js';
import type { Movie } from '../models/movie_db.js';
import type { Rating } from '../models/rating_db.js';


export const movieRouter = express.Router();
const movieController = new MovieController();

movieRouter.get('/movieAPI/:page', async (req: Request, res: Response) => {
    if (typeof req.params.page !== 'string') {
      res.status(400).send('Invalid page');
      return;
    }

    const page = parseInt(req.params.page, 10);
    const movie = await movieController.getAllMovies(page, 50);

    res.json({ ...movie });
});

movieRouter.get('/movieAPI/detail/:id', async (req: Request, res: Response) => {
    if (typeof req.params.id !== 'string') {
        res.status(400).send('Invalid id');
        return;
    }

    const movieId = parseInt(req.params.id, 10);
 
    const enum promiseData {
      movie,
      ratings,
    }

    let promises: Array<Promise<Movie | Rating[] | undefined>> = [];
    promises[promiseData.movie] = movieController.getMovieById(movieId);
    promises[promiseData.ratings] = movieController.getMovieRatingsById(movieId);
    const data = await Promise.all(promises);

    const movie = data[promiseData.movie] as Movie | undefined;
    const rating = data[promiseData.ratings] as Rating[] | undefined;
   
    res.json({ ...(movie ?? {}), ratings: rating });
});

movieRouter.get('/movieAPI/year/:page', async (req: Request, res: Response) => {
    if (typeof req.params.page !== 'string') {
      res.status(400).send('Invalid page');
      return;
    }

    const page = parseInt(req.params.page, 10);
    const movie = await movieController.getMoviesByReleaseDate(page, 50);

    res.json({ ...(movie ?? []) });
});

