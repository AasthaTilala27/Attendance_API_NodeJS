require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Faculty = require("./models/Faculty");
const Attendance = require("./models/Attendance");
const auth = require("./middleware/auth");

const app = express();
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err.message));

function getToday() {
  return new Date().toISOString().split("T")[0];
}

app.get("/", (req, res) => {
  res.send("Attendance API is running");
});

// 1. Register faculty 
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const exists = await Faculty.findOne({ email: email });
    if (exists) {
      return res.status(400).json({ message: "Faculty already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const faculty = await Faculty.create({
      name: name,
      email: email,
      password: hashedPassword
    });

    res.status(201).json({ message: "Faculty registered", id: faculty._id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//  2. Login faculty
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const faculty = await Faculty.findOne({ email: email });
    if (!faculty) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, faculty.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: faculty._id, email: faculty.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ message: "Login successful", token: token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3. Mark attendance (protected)
app.post("/api/attendance", auth, async (req, res) => {
  try {
    const { employeeName, employeeId, status } = req.body;

    if (!employeeName || !employeeId) {
      return res.status(400).json({ message: "Name and ID are required" });
    }

    const today = getToday();

    const already = await Attendance.findOne({ employeeId: employeeId, date: today });
    if (already) {
      return res.status(400).json({ message: "Attendance already marked today" });
    }

    const record = await Attendance.create({
      employeeName: employeeName,
      employeeId: employeeId,
      date: today,
      status: status || "Present",
      markedBy: req.faculty.id
    });

    res.status(201).json({ message: "Attendance marked", data: record });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 4. Get today's attendance (protected)
app.get("/api/attendance/today", auth, async (req, res) => {
  try {
    const records = await Attendance.find({ date: getToday() });
    res.json({ date: getToday(), count: records.length, data: records });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 5. Get attendance by date (protected)
app.get("/api/attendance", auth, async (req, res) => {
  try {
    const date = req.query.date;

    if (!date) {
      return res.status(400).json({ message: "Please give date like ?date=2026-12-08" });
    }

    const records = await Attendance.find({ date: date });
    res.json({ date: date, count: records.length, data: records });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});