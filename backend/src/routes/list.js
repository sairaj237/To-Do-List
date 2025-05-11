import express from 'express';
const router = express.Router();
import List from '../models/list.js';
import User from '../models/user.js';

// Create a new todo list item
router.post("/create", async (req, res) => {
  try {
    const { title, body, userId } = req.body;
    
    // Create new list item
    const list = new List({
      title,
      body,
      user: userId
    });
    
    // Save the list item
    await list.save();
    
    // Add list reference to user
    await User.findByIdAndUpdate(userId, {
      $push: { list: list._id }
    });

    res.status(201).json({ list });
  } catch (error) {
    console.error("List creation error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get user's todo lists
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const lists = await List.find({ user: userId }).sort({ createdAt: -1 });
    res.status(200).json({ lists });
  } catch (error) {
    console.error("Fetch lists error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Update a todo list item
router.put("/:listId", async (req, res) => {
  try {
    const { listId } = req.params;
    const { title, body } = req.body;
    
    const updatedList = await List.findByIdAndUpdate(
      listId,
      { title, body },
      { new: true }
    );
    
    res.status(200).json({ list: updatedList });
  } catch (error) {
    console.error("Update list error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Delete a todo list item
router.delete("/:listId/:userId", async (req, res) => {
  try {
    const { listId, userId } = req.params;
    
    // Remove list item
    await List.findByIdAndDelete(listId);
    
    // Remove reference from user
    await User.findByIdAndUpdate(userId, {
      $pull: { list: listId }
    });
    
    res.status(200).json({ message: "List item deleted successfully" });
  } catch (error) {
    console.error("Delete list error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router; 