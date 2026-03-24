# Student Course Registration System

A complete full-stack web application for student course registration with modern UI, form validation, and MongoDB data persistence.

## 📋 Project Completed Features 

### ✅ Frontend (HTML5, CSS3, JavaScript)
- **Responsive Design**: Works on desktop, tablet, and mobile devices (media queries, flexbox, grid)
- **Form Validation**: Email format, password strength, name length checks using DOM API
- **Interactive Pages**: Login, Register, and Course Dashboard with dynamic content updates
- **DOM API Usage**: Real-time error display, class manipulation, element selection and content manipulation
- **Fetch API**: JSON data exchange with backend for all CRUD operations

### ✅ Backend (Node.js, Express.js)
- **RESTful API**:
  - `POST /students/register` - User registration with validation
  - `POST /students/login` - User authentication
  - `GET /courses` - Fetch all available courses
  - `POST /enroll` - Enroll student in a course
  - `GET /students/:id/enrollments` - Get user's enrolled courses
  - `POST /seed-courses` - Initialize sample courses (for first-time setup)

### ✅ Database (MongoDB)
- **Models with validation**:
  - **Student**: Name, Email (unique), Password, Enrolled Courses
  - **Course**: Title, Description, Instructor, Credits, Capacity, Enrolled Students
  - **Enrollment**: Student ID, Course ID, Enrollment Date, Grade
- **CRUD Operations**: Create, Read, Update operations for all entities
- **Relationships**: Student and Course links through Enrollment model
- **Data Persistence**: All data stored in MongoDB (survives server restart)

### ✅ Version Control (Git)
- Initialized git repository
- Committed to GitHub repository: https://github.com/Mahajanmayur14/student-registration
- Proper .gitignore configuration

### ✅ Development Tools
- **VS Code**: Full development environment
- **Browser DevTools**: Debugging guide included below
- Error handling and validation throughout

---

## 🚀 Getting Started

### Prerequisites
1. **Node.js** (v14+): [Download](https://nodejs.org/)
2. **MongoDB**: [Install Local MongoDB](https://docs.mongodb.com/manual/installation/)
3. **Git**: [Download](https://git-scm.com/)
4. **VS Code**: [Download](https://code.visualstudio.com/)

### Installation

#### 1. Start MongoDB
```bash
# Windows
mongod

# macOS/Linux
brew services start mongodb-community
# OR
mongod
```

#### 2. Backend Setup
```bash
cd backend
npm install
node server.js
```

You should see:
```
✅ MongoDB connected
✅ Server running on http://localhost:3000
📚 To seed courses, visit http://localhost:3000/seed-courses
```

#### 3. Initialize Sample Courses (First Time Only)
Open browser and visit: `http://localhost:3000/seed-courses`

#### 4. Frontend Setup
You have two options:

**Option A: Using Python HTTP Server**
```bash
cd frontend
python -m http.server 5500
```
Then open: `http://localhost:5500/index.html`

**Option B: Using Live Server (VS Code Extension)**
- Install "Live Server" extension in VS Code
- Right-click `frontend/index.html` → "Open with Live Server"

---

## 📱 Using the Application

1. **Home Page**: `index.html` - Landing page with navigation
2. **Register**: Create new student account
3. **Login**: Sign in with registered credentials
4. **Dashboard**: View available courses and enroll
5. **Logout**: Clear session and return to login

### Test Credentials (After First Registration)
```
Email: test@example.com
Password: password123
```

---

## 🔧 API Endpoints

### Register Student
**POST** `/students/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
**POST** `/students/login`
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Courses
**GET** `/courses`
Returns all available courses with enrollment count

### Enroll in Course
**POST** `/enroll`
```json
{
  "studentId": "user_id",
  "courseId": "course_id"
}
```

### Get Student's Enrollments
**GET** `/students/:id/enrollments`
Returns all courses enrolled by the student

---

## 🐛 Debugging with Browser DevTools

### How to Open DevTools
- **Windows/Linux**: Press `F12` or `Ctrl+Shift+I`
- **macOS**: Press `Cmd+Option+I`

### 1. Console Tab
```javascript
// Check stored user ID
console.log(localStorage.getItem("userId"));

// Test API endpoint
fetch("http://localhost:3000/courses")
  .then(r => r.json())
  .then(d => console.log(d));
```

### 2. Network Tab
- Click **Network** tab
- Reload the page (Ctrl+R)
- Click on requests to view:
  - **Request Headers**: See what was sent
  - **Response**: See JSON data returned
  - **Status Code**: 200 (success), 400 (validation error), 404 (not found), 500 (server error)

### 3. Application Tab
- View **LocalStorage**: See saved `userId` and `userName`
- Cookies are stored here if used

### 4. Console for Errors
- Look for red error messages
- Click on file name to jump to source code
- Common errors:
  - `Failed to fetch` → MongoDB/Backend not running
  - `Cannot read property` → API returned null instead of object
  - `Validation error` → Check form input requirements

### 5. Breakpoints & Stepping
In **Sources** tab:
```javascript
// Click line number to add breakpoint
function login() {
  const email = document.getElementById("email").value; // Breakpoint here
  // Code pauses here, inspect variables on the right
}
```

---

## 📁 Project Structure

```
student-registration/
├── frontend/
│   ├── index.html           # Landing page
│   ├── login.html           # Login form
│   ├── register.html        # Registration form
│   ├── dashboard.html       # Course enrollment
│   ├── css/
│   │   └── style.css        # Responsive styling
│   └── js/
│       ├── api.js           # API base URL
│       ├── auth.js          # Form validation & auth functions
│       └── dashboard.js     # Course loading & enrollment
├── backend/
│   ├── server.js            # Express server & routes
│   ├── package.json         # Dependencies
│   ├── models/
│   │   ├── Student.js       # Student schema
│   │   ├── Course.js        # Course schema
│   │   └── Enrollment.js    # Enrollment schema
│   └── node_modules/        # Dependencies (generated)
├── .gitignore              # Git ignore rules
└── README.md               # This file
```

---

## 🛠 Technologies Used

| Layer | Technologies |
|-------|---|
| **Frontend** | HTML5, CSS3, JavaScript (Vanilla) |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose ODM |
| **API Communication** | Fetch API, JSON |
| **Version Control** | Git, GitHub |
| **Development** | VS Code, Browser DevTools |

---

## 📝 Form Validation

All forms include client-side validation:
- **Name**: Minimum 2 characters
- **Email**: Valid email format (regex)
- **Password**: Minimum 6 characters
- **Error Messages**: Displayed below each input field
- **Real-time Feedback**: Errors clear when corrected

Server-side validation also checks:
- Duplicate email prevention
- Data type checking
- Required field validation

---

## 🔒 Security Notes

Current implementation is for educational purposes. For production:
- ⚠️ Use password hashing (bcryptjs)
- ⚠️ Add JWT authentication tokens
- ⚠️ Use HTTPS
- ⚠️ Add rate limiting
- ⚠️ Validate all input on server
- ⚠️ Add CSRF protection

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| `mongodb://localhost:27017 connection refused` | Start MongoDB: `mongod` or `brew services start mongodb-community` |
| `ERR_EMPTY_RESPONSE` | Make sure backend is running on port 3000 |
| `Cannot read property '_id' of undefined` | Make sure to register and login first |
| `Course list empty` | Run `http://localhost:3000/seed-courses` to add sample courses |
| `CORS error` | Ensure `cors` package is installed and used in `server.js` |

---

## 📚 Learning Resources

- [MDN Web Docs - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN Web Docs - DOM API](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [Browser DevTools Tutorial](https://developer.chrome.com/docs/devtools/)

---

## ✨ Features Implemented per Requirements

✅ **HTML5, CSS3, JavaScript** - Responsive UI with proper semantics  
✅ **Form Validation** - Email, password strength, required fields  
✅ **DOM API** - Element selection, content manipulation, event handling  
✅ **Fetch API & JSON** - All data exchange using JSON  
✅ **Node.js & Express.js** - RESTful API with routing  
✅ **MongoDB** - Data persistence with CRUD operations  
✅ **Git Version Control** - Committed to GitHub  
✅ **VS Code Development** - Full IDE support  
✅ **Browser DevTools Debugging** - Network inspection, console logging, breakpoints  

---

## 👨‍💻 Author
Created as a complete Student Course Registration System demonstrating full-stack web development principles.

---

## 📄 License
Open source - feel free to use for educational purposes.
