function loadCourses() {
  fetch(API + "/courses")
  .then(res => res.json())
  .then(data => {
    let html = "";
    data.forEach(c => {
      html += `
        <div class="card">
          <h3>${c.title}</h3>
          <p>${c.description}</p>
          <button onclick="enroll('${c._id}')">Enroll</button>
        </div>
      `;
    });
    document.getElementById("courses").innerHTML = html;
  });
}

function enroll(courseId) {
  fetch(API + "/enroll", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      studentId: localStorage.getItem("userId"),
      courseId: courseId
    })
  }).then(() => alert("Enrolled Successfully 🚀"));
}

function logout() {
  localStorage.clear();
  window.location = "login.html";
}

// Auto load
loadCourses();