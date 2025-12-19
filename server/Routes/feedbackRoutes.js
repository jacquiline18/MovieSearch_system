import express from "express";
import { addFeedback, getFeedback } from "../Controller/feedbackController.js";

const router = express.Router();

router.post("/add", addFeedback);
router.get("/:movieId", getFeedback);

export default router;
