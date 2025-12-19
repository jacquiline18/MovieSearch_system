//we will handle connectivity between express and mongodb
import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config()
const connectDb = () => {
    try {
        mongoose.connect("mongodb://127.0.0.1:27017/moviesdb");
        console.log("MongoDB connected successfully");

    }catch (error) {
        console.error("MongoDB connection failed:", error);
        
    }
}
export default connectDb
