import { Router } from "express";
import { getMovies, getMovie, createMovie } from "../controllers/movie.controllers.js";
const movieRoute = Router();

movieRoute.get('/api/movie', getMovies)
//routing i metody
movieRoute.get('/api/movie/:id', getMovie);
movieRoute.post('/api/movie', createMovie);



export default movieRoute;