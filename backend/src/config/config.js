import dotenv from 'dotenv';
dotenv.config();

export default {
  mongoURI: process.env.MONGODB_URI || 'mongodb://localhost:27017/todo-list',
  port: 5000
}; 