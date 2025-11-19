// Import required packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Create Express app
const app = express();

// Middlewares
app.use(cors());            // Allow frontend (React) to access backend
app.use(express.json());    // Parse JSON body

// -------------------------
// 1. Connect to MongoDB
// -------------------------
mongoose.connect("mongodb://127.0.0.1:27017/studentdata")  // Database name: studentdata
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error);
  });

// -------------------------
// 2. Create Schema
// -------------------------
const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  course: String,
});

// -------------------------
// 3. Create Model
// -------------------------
const Student = mongoose.model("Student", studentSchema);

// -------------------------
// 4. Add Student (POST API)
// -------------------------
app.post("/students", async (req, res) => {
  try {
     console.log(req.body);
    const student = new Student({
      name: req.body.name,
      email: req.body.email,
      age: req.body.age,
      course: req.body.course,
    });

    await student.save();

    return res.json({
      success: true,
      message: "Student Registered Successfully!",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to register student",
    });
  }
});

// -------------------------
// 5. Get All Students (GET API)
// -------------------------
app.get("/students", async (req, res) => {
  try {
    const allStudents = await Student.find();
    res.json(allStudents);
  } catch (error) {
    res.status(500).json({ message: "Error fetching students" });
  }
});

// -------------------------
// 6. Start the Server
// -------------------------
app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});
