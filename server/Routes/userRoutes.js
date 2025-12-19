import express from "express";
import { signup, login, submitFeedback, getFeedback } from "../Controller/userController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// User authentication routes
router.post("/signup", signup);
router.post("/login", login);

// Feedback routes (protected)
router.post("/submit-feedback", auth, submitFeedback);
router.get("/feedback/:movieId", getFeedback);

export default router;
