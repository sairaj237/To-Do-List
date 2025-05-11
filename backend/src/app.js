import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import "./controllers/connect.js";
import authRoutes from './routes/auth.js';
import listRoutes from './routes/list.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-vercel-app-name.vercel.app'] 
    : ['http://localhost:5173', 'http://localhost:5000']
}));
app.use(express.json());

// Health check route for Vercel
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/lists', listRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Only listen to port if not in Vercel
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

// For Vercel deployment
export default app;