import express from 'express';
const router = express.Router();
import User from '../models/user.js';
import bcrypt from 'bcrypt';

router.post("/register", async (req, res) => {
  try {
    const { email, username, password } = req.body;
const hashedPassword = await bcrypt.hash(password, 10); 
    // ✅ Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // ✅ Create new user if not found
    const user = new User({ email, username, password: hashedPassword });
    

    // Save the user to the database
    await user.save();

    // Send response with the user object
    res.status(200).json({ user });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});



router.post("/signin", async (req, res) => {
 try{
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    const isMatch = await bcrypt.compare(req.body.password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const {password, ...userData} = user._doc;
    res.status(200).json({ message: "Login successful", user: userData });
 }catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});





export default router;

