// Check if user is logged in
function checkAuth() {
  const userId = localStorage.getItem("userId");
  if (!userId) {
    window.location = "login.html";
  }
}

function loadCourses() {
  const courseContainer = document.getElementById("courses");
  
  // Show loading state
  if (courseContainer) {
    courseContainer.innerHTML = "<p>Loading courses...</p>";
  }

  fetch(API + "/courses")
  .then(res => res.json())
  .then(data => {
    let html = "";
    
    if (!Array.isArray(data) || data.length === 0) {
      html = "<p style='grid-column: 1/-1; text-align: center;'>No courses available</p>";
    } else {
      data.forEach(c => {
        const enrolled = c.enrolledStudents ? c.enrolledStudents.length : 0;
        const capacity = c.capacity || 50;
        const isFull = enrolled >= capacity;
        
        html += `
          <div class="course-card">
            <h3>${c.title}</h3>
            <p><strong>Instructor:</strong> ${c.instructor || "Unassigned"}</p>
            <p>${c.description}</p>
            <div style="margin: 10px 0;">
              <span class="badge">Credits: ${c.credits || 3}</span>
              <span class="badge">${enrolled}/${capacity} Enrolled</span>
            </div>
            <button onclick="enroll('${c._id}')" ${isFull ? 'disabled' : ''} 
                    style="${isFull ? 'opacity: 0.5; cursor: not-allowed;' : ''}">
              ${isFull ? '❌ Course Full' : '✓ Enroll Now'}
            </button>
          </div>
        `;
      });
    }
    
    if (courseContainer) {
      courseContainer.innerHTML = `<div class="courses-grid">${html}</div>`;
    }
  })
  .catch(error => {
    if (courseContainer) {
      courseContainer.innerHTML = `<p style='color: #fca5a5;'>Error loading courses: ${error.message}</p>`;
    }
    console.error("Error loading courses:", error);
  });
}

function enroll(courseId) {
  const studentId = localStorage.getItem("userId");
  const button = event.target;
  const originalText = button.textContent;
  
  button.disabled = true;
  button.textContent = "Enrolling...";

  fetch(API + "/enroll", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      studentId: studentId,
      courseId: courseId
    })
  })
  .then(res => res.json())
  .then(data => {
    button.disabled = false;
    button.textContent = originalText;
    
    if (data.success) {
      alert("✅ " + (data.message || "Enrolled Successfully"));
      loadCourses(); // Refresh course list
    } else {
      alert("❌ " + (data.message || "Enrollment failed"));
    }
  })
  .catch(error => {
    button.disabled = false;
    button.textContent = originalText;
    alert("❌ Error: " + error.message);
  });
}

function logout() {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.clear();
    window.location = "login.html";
  }
}

// Auto load on page ready
document.addEventListener("DOMContentLoaded", () => {
  checkAuth();
  loadCourses();
});