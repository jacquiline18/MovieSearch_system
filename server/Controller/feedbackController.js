import Feedback from "../Model/FeedbackModel.js";

export const addFeedback = async (req, res) => {
  try {
    const { movieId, rating, comment } = req.body;
    const userId = "anonymous";

    if (!movieId || !rating) {
      return res.status(400).json({ message: "Movie ID and rating are required" });
    }

    const newFeedback = new Feedback({
      userId,
      movieId,
      rating,
      comment
    });

    await newFeedback.save();
    res.status(201).json({ message: "Feedback saved successfully", feedback: newFeedback });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getFeedback = async (req, res) => {
  try {
    const { movieId } = req.params;
    const feedback = await Feedback.find({ movieId });
    res.json({ feedback });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
