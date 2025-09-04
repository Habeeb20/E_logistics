import mongoose from 'mongoose';
import dotenv from "dotenv"
dotenv.config();
export async function connectDB(): Promise<void> {
  try {
    const mongoUri = process.env.MONGO_URI || 'localhost:27017/chowdeck';
    await mongoose.connect(mongoUri);
    console.log('Backend: Connected to MongoDB');
  } catch (error) {
    console.error('Backend: MongoDB connection error:', error);
    process.exit(1);
  }
}