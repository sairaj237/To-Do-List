import express from 'express';
import { protect } from '../middlewares/auth.js';
import Task from '../models/task.js';
import User from '../models/user.js';

const router = express.Router();

// Get all tasks for a user
router.get('/', protect, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort('order');
    res.json({ tasks });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ message: "Error fetching tasks", error: error.message });
  }
});

// Create a new task
router.post('/', protect, async (req, res) => {
  try {
    const { title } = req.body;
    const lastTask = await Task.findOne({ user: req.user._id }).sort('-order');
    const order = lastTask ? lastTask.order + 1 : 0;

    const task = new Task({
      title,
      user: req.user._id,
      order
    });

    await task.save();
    
    // Update user's list array
    await User.findByIdAndUpdate(
      req.user._id,
      { $push: { list: task._id } }
    );

    // Return the complete task object
    const populatedTask = await Task.findById(task._id);
    res.status(201).json({ task: populatedTask });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ message: "Error creating task", error: error.message });
  }
});

// Delete a task
router.delete('/:id', protect, async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Remove task from user's list array first
    await User.findByIdAndUpdate(
      req.user._id,
      { $pull: { list: task._id } }
    );

    // Then delete the task
    await task.deleteOne();
    
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ message: "Error deleting task", error: error.message });
  }
});

// Reorder tasks
router.put('/reorder', protect, async (req, res) => {
  try {
    const { taskId, direction } = req.body;
    const task = await Task.findOne({ _id: taskId, user: req.user._id });
    
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Get all tasks sorted by current order
    const tasks = await Task.find({ user: req.user._id }).sort('order');
    
    // Find the current task's index
    const currentIndex = tasks.findIndex(t => t._id.toString() === taskId);
    
    if (currentIndex === -1) {
      return res.status(404).json({ message: "Task not found in user's tasks" });
    }
    
    // Calculate the target index based on direction
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    // Check if the move is valid
    if (targetIndex < 0 || targetIndex >= tasks.length) {
      return res.json({ tasks }); // No change if move is invalid
    }
    
    // Swap the orders of the current task and the target task
    const tempOrder = tasks[currentIndex].order;
    tasks[currentIndex].order = tasks[targetIndex].order;
    tasks[targetIndex].order = tempOrder;
    
    // Save all tasks to ensure orders are updated
    await Promise.all(tasks.map(t => t.save()));
    
    // Get the updated tasks list
    const updatedTasks = await Task.find({ user: req.user._id }).sort('order');
    res.json({ tasks: updatedTasks });
  } catch (error) {
    console.error('Error reordering tasks:', error);
    res.status(500).json({ message: "Error reordering tasks", error: error.message });
  }
});

// Update a task
router.put('/:id', protect, async (req, res) => {
  try {
    const { title } = req.body;
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { title },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ task });
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ message: "Error updating task", error: error.message });
  }
});

export default router; 