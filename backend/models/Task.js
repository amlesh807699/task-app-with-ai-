const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
    category: {
      type: String,
      enum: ["General", "Work", "Personal", "Shopping", "Study"],
      default: "General"
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", TaskSchema);
