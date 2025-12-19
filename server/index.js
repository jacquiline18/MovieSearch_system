import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDb from "./Db/db.js";
import userRoutes from "./Routes/userRoutes.js";
import movieRoutes from "./Routes/MOVIE_SEARCHRoutes.js";
import feedbackRoutes from "./Routes/feedbackRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const startServer = async () => {
  try {
    await connectDb();

    app.use("/api/users", userRoutes);
    app.use("/api/movies", movieRoutes);
    app.use("/api/feedback", feedbackRoutes);

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
