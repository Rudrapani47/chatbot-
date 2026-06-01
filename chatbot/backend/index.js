import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import chatbotRoutes from './routes/chatbot.route.js';
import connectDB from './config/db.js';

dotenv.config();

connectDB();

const app = express();

const port = process.env.PORT || 3000;

// middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/bot/v1/", chatbotRoutes);

app.listen(port, () => {
    console.log(`Server is Running on Port ${port}`);
});