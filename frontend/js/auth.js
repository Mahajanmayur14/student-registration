// Validation functions
function validateEmail(email) {
  const regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return regex.test(email);
}

function validateName(name) {
  return name.trim().length >= 2;
}

function validatePassword(password) {
  return password.length >= 6;
}

function showError(inputElement, message) {
  inputElement.classList.add("error");
  const errorDiv = inputElement.parentElement.querySelector(".error-message") || 
                   document.createElement("div");
  errorDiv.className = "error-message show";
  errorDiv.textContent = message;
  if (!inputElement.parentElement.querySelector(".error-message")) {
    inputElement.parentElement.appendChild(errorDiv);
  }
}

function clearError(inputElement) {
  inputElement.classList.remove("error");
  const errorDiv = inputElement.parentElement.querySelector(".error-message");
  if (errorDiv) {
    errorDiv.classList.remove("show");
  }
}

function register() {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  
  let isValid = true;
  
  // Validate name
  if (!validateName(nameInput.value)) {
    showError(nameInput, "Name must be at least 2 characters");
    isValid = false;
  } else {
    clearError(nameInput);
  }
  
  // Validate email
  if (!validateEmail(emailInput.value)) {
    showError(emailInput, "Please enter a valid email");
    isValid = false;
  } else {
    clearError(emailInput);
  }
  
  // Validate password
  if (!validatePassword(passwordInput.value)) {
    showError(passwordInput, "Password must be at least 6 characters");
    isValid = false;
  } else {
    clearError(passwordInput);
  }
  
  if (!isValid) return;
  
  // Disable button during request
  const button = event.target;
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = "Registering...";

  fetch(API + "/students/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: nameInput.value,
      email: emailInput.value,
      password: passwordInput.value
    })
  })
  .then(res => res.json())
  .then(data => {
    button.disabled = false;
    button.textContent = originalText;
    
    if (data.success) {
      alert("✅ Registered Successfully! Redirecting to login...");
      window.location = "login.html";
    } else {
      showError(emailInput, data.message || "Registration failed");
    }
  })
  .catch(error => {
    button.disabled = false;
    button.textContent = originalText;
    alert("❌ Error: " + error.message);
  });
}

function login() {
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  
  let isValid = true;
  
  // Validate email
  if (!validateEmail(emailInput.value)) {
    showError(emailInput, "Please enter a valid email");
    isValid = false;
  } else {
    clearError(emailInput);
  }
  
  // Validate password
  if (!passwordInput.value.length < 1) {
    clearError(passwordInput);
  }
  
  if (!isValid) return;
  
  // Disable button during request
  const button = event.target;
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = "Logging in...";

  fetch(API + "/students/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: emailInput.value,
      password: passwordInput.value
    })
  })
  .then(res => res.json())
  .then(data => {
    button.disabled = false;
    button.textContent = originalText;
    
    if (data.success) {
      localStorage.setItem("userId", data.user._id);
      localStorage.setItem("userName", data.user.name);
      alert("✅ Login Successful!");
      window.location = "dashboard.html";
    } else {
      showError(emailInput, data.message || "Invalid Credentials");
    }
  })
  .catch(error => {
    button.disabled = false;
    button.textContent = originalText;
    alert("❌ Error: " + error.message);
  });
}