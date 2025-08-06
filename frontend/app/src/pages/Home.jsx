import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useNavigate } from "react-router-dom"; // still imported if needed later
import "../css/home.css";

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [form, setForm] = useState({ title: "", category: "", completed: false });
  const token = localStorage.getItem("token");

  // ✅ Fetch all tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
    gsap.from(".task-card", { opacity: 0, y: 40, duration: 0.8, stagger: 0.1 });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // ✅ Delete task
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks();
    } catch (err) {
      console.error("Error deleting task:", err.response?.data || err.message);
    }
  };

  // ✅ Edit task
  const handleEdit = (task) => {
    setEditingTask(task._id);
    setForm({ title: task.title, category: task.category, completed: task.completed });
  };

  // ✅ Update task
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingTask) return;

    try {
      await axios.put(
        `http://localhost:5000/api/tasks/${editingTask}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setEditingTask(null);
      setForm({ title: "", category: "", completed: false });
      fetchTasks();
    } catch (err) {
      console.error("Error updating task:", err.response?.data || err.message);
    }
  };

  // ✅ Mark task as complete (stay on Home page)
  const handleComplete = async (task) => {
    try {
      await axios.post(
        `http://localhost:5000/api/tasks/complete`,
        { taskId: task._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // ✅ Update task locally instead of navigating
      setTasks(tasks.map((t) => 
        t._id === task._id ? { ...t, completed: true } : t
      ));

      alert("Task marked as completed!");
    } catch (err) {
      console.error("Error completing task:", err.response?.data || err.message);
    }
  };

  return (
    <div className="home-page">
      <h2>🌌 All Tasks</h2>

      {loading ? (
        <p style={{ color: "#fff" }}>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p style={{ color: "#fff" }}>No tasks available.</p>
      ) : (
        <div className="tasks-container">
          {tasks.map((task) => (
            <motion.div
              className="task-card"
              key={task._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="task-title">{task.title}</div>
              <div className="task-category">{task.category || "Uncategorized"}</div>
              <div
                className={`task-status ${task.completed ? "completed" : "pending"}`}
              >
                {task.completed ? "✅ Completed" : "⏳ Pending"}
              </div>

              <div className="task-actions">
                <button className="update-btn" onClick={() => handleEdit(task)}>Update</button>
                <button className="delete-btn" onClick={() => handleDelete(task._id)}>Delete</button>
                {!task.completed && (
                  <button className="complete-btn" onClick={() => handleComplete(task)}>Complete</button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {editingTask && (
        <form className="edit-form" onSubmit={handleUpdate}>
          <h3 style={{ color: "#00ffff", textAlign: "center" }}>Edit Task</h3>
          <input
            type="text"
            name="title"
            placeholder="Task Title"
            value={form.title}
            onChange={handleChange}
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
          />
          <select
            name="completed"
            value={form.completed}
            onChange={(e) => setForm({ ...form, completed: e.target.value === "true" })}
          >
            <option value={false}>Pending</option>
            <option value={true}>Completed</option>
          </select>
          <button type="submit">Save Changes</button>
        </form>
      )}
    </div>
  );
};

export default Home;
