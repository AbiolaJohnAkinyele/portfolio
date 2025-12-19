import express from 'express';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import postRoutes from './routes/post.routes.js';
import errorHandler from './middlewares/error.middleware.js';


const app = express();


connectDB();
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);


app.use(errorHandler);


export default app;