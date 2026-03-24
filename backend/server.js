const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

const Student = require("./models/Student");
const Course = require("./models/Course");
const Enrollment = require("./models/Enrollment");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/student-registration", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Register endpoint
app.post("/students/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields required" });
    }
    
    if (password.length < 6) {
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
    }
    
    // Check if email exists
    const existingStudent = await Student.findOne({ email: email.toLowerCase() });
    if (existingStudent) {
      return res.status(409).json({ success: false, message: "Email already registered" });
    }
    
    // Create new student
    const student = new Student({ name, email: email.toLowerCase(), password });
    await student.save();
    
    res.status(201).json({ 
      success: true, 
      message: "Registration successful",
      studentId: student._id 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Login endpoint
app.post("/students/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password required" });
    }
    
    const student = await Student.findOne({ email: email.toLowerCase() });
    
    if (!student || student.password !== password) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
    
    res.json({ 
      success: true, 
      user: { _id: student._id, name: student.name, email: student.email } 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all courses
app.get("/courses", async (req, res) => {
  try {
    const courses = await Course.find().populate("enrolledStudents", "name email");
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Enroll student in course
app.post("/enroll", async (req, res) => {
  try {
    const { studentId, courseId } = req.body;
    
    if (!studentId || !courseId) {
      return res.status(400).json({ success: false, message: "Student ID and Course ID required" });
    }
    
    // Check if student exists
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    
    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }
    
    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({ studentId, courseId });
    if (existingEnrollment) {
      return res.status(409).json({ success: false, message: "Already enrolled in this course" });
    }
    
    // Check course capacity
    if (course.enrolledStudents.length >= course.capacity) {
      return res.status(409).json({ success: false, message: "Course is full" });
    }
    
    // Create enrollment
    const enrollment = new Enrollment({ studentId, courseId });
    await enrollment.save();
    
    // Add to student's enrolledCourses
    student.enrolledCourses.push(courseId);
    await student.save();
    
    // Add to course's enrolledStudents
    course.enrolledStudents.push(studentId);
    await course.save();
    
    res.json({ success: true, message: "Enrolled successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get student enrollments
app.get("/students/:id/enrollments", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate("enrolledCourses");
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student.enrolledCourses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Seed initial courses (run once)
app.post("/seed-courses", async (req, res) => {
  try {
    const coursesCount = await Course.countDocuments();
    
    if (coursesCount > 0) {
      return res.json({ message: "Courses already exist" });
    }
    
    const courses = [
      { title: "JavaScript Basics", description: "Learn JS fundamentals", instructor: "John Doe", credits: 3, capacity: 50 },
      { title: "Advanced React", description: "Master React patterns and hooks", instructor: "Jane Smith", credits: 4, capacity: 40 },
      { title: "Node.js Backend", description: "Build scalable server applications", instructor: "Mike Johnson", credits: 3, capacity: 35 },
      { title: "Web Design", description: "Create beautiful responsive websites", instructor: "Sarah Wilson", credits: 3, capacity: 45 },
      { title: "Database Design", description: "Master SQL and MongoDB", instructor: "Tom Brown", credits: 4, capacity: 30 }
    ];
    
    await Course.insertMany(courses);
    res.json({ success: true, message: "Courses seeded successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📚 To seed courses, visit http://localhost:${PORT}/seed-courses`);
});
