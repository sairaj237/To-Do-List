import express from 'express';
import { protect } from '../middlewares/auth.js';
import Task from '../models/task.js';

const router = express.Router();

// Get all tasks for a user
router.get('/', protect, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort('order');
    res.json({ tasks });
  } catch (error) {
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
    res.status(201).json({ task });
  } catch (error) {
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

    await task.deleteOne();
    res.json({ message: "Task deleted" });
  } catch (error) {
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

    const otherTask = await Task.findOne({
      user: req.user._id,
      order: direction === 'up' ? task.order - 1 : task.order + 1
    });

    if (otherTask) {
      const tempOrder = task.order;
      task.order = otherTask.order;
      otherTask.order = tempOrder;
      await Promise.all([task.save(), otherTask.save()]);
    }

    res.json({ message: "Tasks reordered" });
  } catch (error) {
    res.status(500).json({ message: "Error reordering tasks", error: error.message });
  }
});

export default router; 