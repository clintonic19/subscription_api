import express from 'express';
import dotenv from "dotenv";
import cookieParser from 'cookie-parser';

// Import Local Modules
import mainRoutes from './routes/main.routes.js';
import connectDB from './database/db.js';
import errorHandler from './middlewares/errorHandler.js';
import { arcjetMiddleware } from './middlewares/arcjet.middleware.js';
// import { arcjetMiddleware } from './middlewares/arcjetAuthMiddleware.js';

// App Initialization
const app = express();

// Environment Variables
dotenv.config();

// Database Connection
connectDB();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())

// Arcjet Middleware
app.use(arcjetMiddleware);

// Error Handler Middleware
app.use(errorHandler);

// Routes
app.use('/api', mainRoutes);

// Server Activation
const PORT = process.env.PORT || 3000;

// Listening to the server
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});