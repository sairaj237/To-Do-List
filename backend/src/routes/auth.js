import express from 'express';
import User from '../models/user.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { protect } from '../middlewares/auth.js';
import { verifyFirebaseToken } from '../config/firebase.js';

const router = express.Router();
const JWT_SECRET = 'process.env.JWT_SECRET'; // In production, use environment variable

const generateToken = (userId) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '30d' });
};

router.post("/register", async (req, res) => {
  try {
    const { email, username, password } = req.body;

    if (!email || !username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ email, username, password: hashedPassword });
    await user.save();

    const { password: _, ...userData } = user._doc;
    const token = generateToken(user._id);

    res.status(201).json({
      message: "User registered successfully",
      user: userData,
      token
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const { password: _, ...userData } = user._doc;
    const token = generateToken(user._id);

    res.status(200).json({
      message: "Login successful",
      user: userData,
      token
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.post("/google", async (req, res) => {
  try {
    const { email, username, googleId,firebaseToken } = req.body;


    console.log('Received Google auth request:', {
      email,
      username,
      googleId,
      hasToken: !!firebaseToken
    });

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }
    if (!googleId) {
      return res.status(400).json({ message: "Google ID is required" });
    }
    if (!firebaseToken) {
      return res.status(400).json({ message: "Firebase token is required" });
    }

    try {
      const decodedToken = await verifyFirebaseToken(firebaseToken);
      console.log('Decoded Firebase token:', {
        uid: decodedToken.uid,
        email: decodedToken.email
      });
      if (decodedToken.uid !== googleId) {
        return res.status(401).json({ message: "Invalid Google ID" });
      }
      if (decodedToken.email !== email) {
        return res.status(401).json({ message: "Email mismatch" });
      }
    } catch (error) {
      console.error('Firebase token verification failed:', error);
      return res.status(401).json({ message: "Invalid Firebase token" });
    }
    // Check if user exists
    let user = await User.findOne({ email });

    if (!user) {
      // Create new user if doesn't exist
      user = new User({
        email,
        username: username || email.split('@')[0],
        googleId,
        password: await bcrypt.hash(googleId, 10) // Use googleId as password
      });
      await user.save();
      console.log('Created new user:', { email, username: user.username });
    }else {
      console.log('Found existing user:', { email, username: user.username });
    }

    const { password: _, ...userData } = user._doc;
    const token = generateToken(user._id);

    res.status(200).json({
      message: "Google authentication successful",
      user: userData,
      token
    });
  } catch (error) {
    console.error("Google auth error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
// Get current user profile
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate('list');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;

