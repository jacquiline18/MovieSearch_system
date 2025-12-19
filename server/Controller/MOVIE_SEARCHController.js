import MOVIE_SEARCHModel from "../Model/MOVIE_SEARCHModel.js";

// ------------------------------
// ADD Movie Search
// ------------------------------
import fetch from "node-fetch";
import Movie from "../Model/MOVIE_SEARCHModel.js";

export const getMovieFromAPI = async (req, res) => {
  try {
    const title = req.query.title;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    // 1. Fetch movie from OMDb API
    const apiKey = process.env.OMDB_KEY; // put OMDB KEY in .env
    const response = await fetch(`http://www.omdbapi.com/?apikey=${apiKey}&t=${title}`);
    const data = await response.json();

    // 2. Save search history to DB
    const history = new Movie({ movieName: title, result: data });
    await history.save();

    // 3. Return Data
    res.json(data);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const addMovieSearch = async (req, res) => {
  try {
    const { MOVIE_SEARCH } = req.body;

    if (!MOVIE_SEARCH) {
      return res.status(400).json({ message: "MOVIE_SEARCH is required" });
    }

    const newSearch = await MOVIE_SEARCHModel.create({ MOVIE_SEARCH });
    res.status(201).json({ message: "Search added", data: newSearch });
  } catch (error) {
    res.status(500).json({ message: "Error adding search", error: error.message });
  }
};

// ------------------------------
// GET All Movie Searches
// ------------------------------
export const getMovieSearches = async (req, res) => {
  try {
    const searches = await MOVIE_SEARCHModel.find().sort({ createdAt: -1 });
    res.json({ data: searches });
  } catch (error) {
    res.status(500).json({ message: "Error fetching searches", error: error.message });
  }
};

// ------------------------------
// DELETE a Movie Search
// ------------------------------
export const deleteMovieSearch = async (req, res) => {
  try {
    const { id } = req.params;
    await MOVIE_SEARCHModel.findByIdAndDelete(id);
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting search", error: error.message });
  }
};
