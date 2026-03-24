const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Mock database
let students = [];
let courses = [
  { _id: "1", title: "JavaScript Basics", description: "Learn JS fundamentals" },
  { _id: "2", title: "Advanced React", description: "Master React patterns" },
  { _id: "3", title: "Node.js Backend", description: "Build scalable backends" }
];
let enrollments = [];

// Register endpoint
app.post("/students/register", (req, res) => {
  const { name, email, password } = req.body;
  
  if (!name || !email || !password) {
    return res.json({ success: false, message: "All fields required" });
  }
  
  if (students.find(s => s.email === email)) {
    return res.json({ success: false, message: "Email already registered" });
  }
  
  const student = {
    _id: Date.now().toString(),
    name,
    email,
    password
  };
  
  students.push(student);
  res.json({ success: true, message: "Registration successful" });
});

// Login endpoint
app.post("/students/login", (req, res) => {
  const { email, password } = req.body;
  
  const student = students.find(s => s.email === email && s.password === password);
  
  if (student) {
    res.json({ success: true, user: student });
  } else {
    res.json({ success: false, message: "Invalid credentials" });
  }
});

// Get all courses
app.get("/courses", (req, res) => {
  res.json(courses);
});

// Enroll student
app.post("/enroll", (req, res) => {
  const { studentId, courseId } = req.body;
  
  const enrollment = {
    _id: Date.now().toString(),
    studentId,
    courseId
  };
  
  enrollments.push(enrollment);
  res.json({ success: true, message: "Enrolled successfully" });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
