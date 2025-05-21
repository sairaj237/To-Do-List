import express from 'express';
import cors from 'cors';
import config from './config/config.js';
import "./controllers/connect.js";
import auth from "./routes/auth.js";
import tasks from "./routes/tasks.js";
import dotenv from 'dotenv';
dotenv.config();


const app = express();

// Middleware
app.use(cors({
  origin: ["https://to-do-list-1-uwbk.onrender.com", "http://localhost:3000"], // ← replace with your actual frontend URL
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Todo List API');
});

// Test endpoint
app.get('/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

app.use("/api/v1/auth", auth);
app.use("/api/v1/tasks", tasks);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});