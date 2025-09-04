import express from 'express';
import morgan from 'morgan';
import { logger, consoleLogger } from './utils/logger';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './utils/db';
import userRoutes from "./Users/routes/userRoute"

dotenv.config();



const app = express();
app.use(logger); // Log to file
app.use(consoleLogger); // Log to console




// Apply logging middleware
app.use(logger);
app.use(consoleLogger);
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());

// Mount service routes
app.use('/api/users', userRoutes);


// Connect to MongoDB
connectDB();

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));