const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,   // Ensures no duplicate emails
    lowercase: true // Automatically converts email to lowercase
  },
  password: {
    type: String,
    required: true
  }
}, { timestamps: true }); // Automatically adds createdAt & updatedAt

module.exports = mongoose.model("User", UserSchema);
