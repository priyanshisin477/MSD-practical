const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
// Middleware
app.use(express.json());
app.use(cors());
// MongoDB Connection (simple & stable)
mongoose
 .connect("mongodb://127.0.0.1:27017/studentdb")
 .then(() => console.log(" MongoDB Connected"))
 .catch(err => {
 console.error(" MongoDB Error:", err.message);
 process.exit(1); // stop server if DB fails
 });

 // Schema & Model
const StudentSchema = new mongoose.Schema({
 name: String,
 roll: Number,
 class: String
});
const Student = mongoose.model("Student", StudentSchema);
// Health check
app.get("/", (req, res) => {
 res.send("Student API running");
});
// Add student
app.post("/add", async (req, res) => {
 try {
 await Student.create(req.body);
 res.status(201).json({ message: "Student added" });
 } catch (err) {
 res.status(400).json({ error: "Invalid data" });
 }
});
// Get all students
app.get("/all", async (req, res) => {
 try {
 const students = await Student.find().lean(); // faster
 res.json(students);
 } catch (err) {
 res.status(500).json({ error: "Fetch failed" });
 }
});
// Start server
const PORT = 3000;
app.listen(PORT, () => {
 console.log(` Server running on http://localhost:${PORT}`);
});
