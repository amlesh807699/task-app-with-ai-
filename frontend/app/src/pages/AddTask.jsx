import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import "../css/AddTask.css"; // ✅ Import CSS

const AddTask = () => {
  const [form, setForm] = useState({ title: "", category: "General", completed: false });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const categories = ["General", "Work", "Personal", "Shopping", "Study"];

  // ✅ Animate form on page load using GSAP
  useEffect(() => {
    gsap.from(".add-task-form", { opacity: 0, y: 50, duration: 1, ease: "power3.out" });
  }, []);

  // ✅ Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return alert("Task title is required!");

    try {
      setLoading(true);
      await axios.post(
        "http://localhost:5000/api/tasks",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("✅ Task added successfully!");
      navigate("/"); 
    } catch (err) {
      console.error("Error adding task:", err.response?.data || err.message);
      alert(err.response?.data?.error || "Failed to add task.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div className="add-task-page">
      <motion.form
        onSubmit={handleSubmit}
        className="add-task-form"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, duration: 0.8 }}
      >
        <h2>✨ Add New Task</h2>

        {/* Task Title */}
        <motion.input
          type="text"
          name="title"
          placeholder="Enter Task Title"
          value={form.title}
          onChange={handleChange}
          whileFocus={{ scale: 1.05 }}
        />

        {/* Task Category */}
        <motion.select
          name="category"
          value={form.category}
          onChange={handleChange}
          whileFocus={{ scale: 1.05 }}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </motion.select>

        {/* Task Status */}
        <motion.select
          name="completed"
          value={form.completed}
          onChange={(e) => setForm({ ...form, completed: e.target.value === "true" })}
          whileFocus={{ scale: 1.05 }}
        >
          <option value={false}>Pending</option>
          <option value={true}>Completed</option>
        </motion.select>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {loading ? "Adding..." : "Add Task"}
        </motion.button>
      </motion.form>
    </motion.div>
  );
};

export default AddTask;
