import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const connect = async (req, res) => {
  try {
    // eslint-disable-next-line no-undef
    const uri = `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASS}@${process.env.MONGO_CLUSTER}/${process.env.MONGO_DB}?retryWrites=true&w=majority`;

    await mongoose.connect(uri);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    if (res) {
      res.status(400).json({ message: 'Error connecting to MongoDB' });
    }
  }
};

connect();
