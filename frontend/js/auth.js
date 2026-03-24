function register() {
  if (!name.value || !email.value || !password.value) {
    alert("All fields required!");
    return;
  }

  fetch(API + "/students/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: name.value,
      email: email.value,
      password: password.value
    })
  }).then(() => {
    alert("Registered Successfully");
    window.location = "login.html";
  });
}

function login() {
  fetch(API + "/students/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      localStorage.setItem("userId", data.user._id);
      window.location = "dashboard.html";
    } else {
      alert("Invalid Credentials");
    }
  });
}