// ✅ Import dependencies
const express = require("express");
const router = express.Router();
const Task = require("../models/Task");       // Import Task model
const verifyToken = require("../middleware/AuthMiddleware"); // Import JWT middleware

// ✅ 1. Get all tasks
router.get("/", verifyToken, async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const tasks = await Task.find(filter);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ 2. Create a new task
router.post("/", verifyToken, async (req, res) => {
  try {
    const { title, completed, category } = req.body;
    const newTask = new Task({ title, completed, category });
    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ 3. Mark task as complete
router.post("/complete", verifyToken, async (req, res) => {
  try {
    const { taskId } = req.body;
    if (!taskId) return res.status(400).json({ message: "Task ID is required" });

    const updatedTask = await Task.findByIdAndUpdate(
      taskId,
      { completed: true },
      { new: true }
    );
    if (!updatedTask) return res.status(404).json({ message: "Task not found" });

    res.json(updatedTask);
  } catch (error) {
    console.error("Error completing task:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ 4. Get all completed tasks
router.get("/complete", verifyToken, async (req, res) => {
  try {
    const completedTasks = await Task.find({ completed: true });
    res.json(completedTasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ 5. Get single task by ID
router.get("/:id", verifyToken, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ 6. Update a task
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedTask) return res.status(404).json({ message: "Task not found" });
    res.json(updatedTask);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ 7. Delete a task
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;  // ✅ Export the router
