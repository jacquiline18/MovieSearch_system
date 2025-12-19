import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  movieName: String,
  result: Object,  // store OMDb response
}, { timestamps: true });

export default mongoose.model("MovieSearch", movieSchema);

