import express from "express";
import {
  addMovieSearch,
  getMovieSearches,
  deleteMovieSearch,
  getMovieFromAPI
} from "../Controller/MOVIE_SEARCHController.js";

const router = express.Router();

router.get("/search", getMovieFromAPI);
router.post("/add", addMovieSearch);
router.get("/all", getMovieSearches);
router.delete("/delete/:id", deleteMovieSearch);

export default router;
