import User from "../Model/UserModel.js";
import Feedback from "../Model/FeedbackModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Signup
export const signup = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    console.log('Signup attempt for email:', email);

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    console.log('Existing user:', existingUser);
    if (existingUser) {
      console.log('User already exists for email:', email);
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ fullName, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.json({ message: "Login successful", token, user: { fullName: user.fullName, email: user.email } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Submit Feedback
export const submitFeedback = async (req, res) => {
  try {
    const { movieId, rating, comment } = req.body;
    const userId = req.user.id; // Assuming middleware sets req.user

    if (!movieId || !rating) {
      return res.status(400).json({ message: "Movie ID and rating are required" });
    }

    const newFeedback = new Feedback({
      userId,
      movieId,
      rating,
      comment: comment || ""
    });

    await newFeedback.save();
    res.status(201).json({ message: "Feedback submitted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Feedback for a Movie
export const getFeedback = async (req, res) => {
  try {
    const { movieId } = req.params;

    const feedbacks = await Feedback.find({ movieId }).populate('userId', 'fullName');
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
