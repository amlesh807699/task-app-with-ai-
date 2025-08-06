const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://amlesh134:n3rTuViuaVzoBQYx@cluster0.v9tasnm.mongodb.net/mernDB?retryWrites=true&w=majority"
    );
    console.log("MongoDB Connected Successfully");
  } catch (err) {
    console.error("MongoDB Connection Failed:", err.message);
    process.exit(1); // Stop the app if DB connection fails
  }
};

module.exports = connectDB;
