const registrationForm = document.querySelector("#registration");
const loginForm = document.querySelector("#login");
const errorDisplay = document.querySelector("#errorDisplay");

function showError(message) {
  errorDisplay.style.display = "block";
  errorDisplay.style.backgroundColor = "rgb(226, 164, 164)";
  errorDisplay.style.color = "red";
  errorDisplay.textContent = message;
}

function showSuccess(message) {
  errorDisplay.style.display = "block";
  errorDisplay.style.backgroundColor = "#cfc";
  errorDisplay.style.color = "green";
  errorDisplay.textContent = message;
}

function clearError() {
  errorDisplay.style.display = "none";
  errorDisplay.textContent = "";
}

function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

registrationForm.addEventListener("submit", function (e) {
  e.preventDefault();
  clearError();

  const usernameInput = registrationForm.username;
  const emailInput = registrationForm.email;
  const passwordInput = registrationForm.password;
  const passwordCheckInput = registrationForm.passwordCheck;
  const termsInput = registrationForm.terms;

  let username = usernameInput.value.trim().toLowerCase();
  let email = emailInput.value.trim().toLowerCase();
  let password = passwordInput.value;
  let passwordCheck = passwordCheckInput.value;

  if (username === "") {
    showError("Username cannot be blank.");
    usernameInput.focus();
    return;
  }

  if (username.length < 4) {
    showError("Username must be at least four characters long.");
    usernameInput.focus();
    return;
  }

  if (new Set(username).size < 2) {
    showError("Username must contain at least two unique characters.");
    usernameInput.focus();
    return;
  }

  if (!/^[a-zA-Z0-9]+$/.test(username)) {
    showError("Username cannot contain special characters or whitespace.");
    usernameInput.focus();
    return;
  }

  const users = getUsers();

  if (users.some((user) => user.username === username)) {
    showError("That username is already taken.");
    usernameInput.focus();
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    showError("Email must be a valid email address.");
    emailInput.focus();
    return;
  }

  if (email.endsWith("@example.com")) {
    showError('Email must not be from the domain "example.com".');
    emailInput.focus();
    return;
  }

  if (password.length < 12) {
    showError("Passwords must be at least 12 characters long.");
    passwordInput.focus();
    return;
  }

  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
    showError(
      "Passwords must have at least one uppercase and one lowercase letter."
    );
    passwordInput.focus();
    return;
  }

  if (!/[0-9]/.test(password)) {
    showError("Passwords must contain at least one number.");
    passwordInput.focus();
    return;
  }

  if (!/[!@#$%^&*(),.?\":{}|<>]/.test(password)) {
    showError("Passwords must contain at least one special character.");
    passwordInput.focus();
    return;
  }

  if (password.toLowerCase().includes("password")) {
    showError('Passwords cannot contain the word "password".');
    passwordInput.focus();
    return;
  }

  if (password.toLowerCase().includes(username)) {
    showError("Passwords cannot contain the username.");
    passwordInput.focus();
    return;
  }

  if (password !== passwordCheck) {
    showError("Both passwords must match.");
    passwordCheckInput.focus();
    return;
  }

  if (!termsInput.checked) {
    showError("The terms and conditions must be accepted.");
    termsInput.focus();
    return;
  }

  users.push({
    username,
    email,
    password,
  });

  saveUsers(users);

  registrationForm.reset();

  showSuccess("Registration successful!");
});

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  clearError();

  const usernameInput = loginForm.username;
  const passwordInput = loginForm.password;
  const persistInput = loginForm.persist;

  let username = usernameInput.value.trim().toLowerCase();
  let password = passwordInput.value;

  if (username === "") {
    showError("Username cannot be blank.");
    usernameInput.focus();
    return;
  }

  const users = getUsers();

  const user = users.find((u) => u.username === username);

  if (!user) {
    showError("Username must exist.");
    usernameInput.focus();
    return;
  }

  if (password === "") {
    showError("Password cannot be blank.");
    passwordInput.focus();
    return;
  }

  if (user.password !== password) {
    showError("Password is incorrect.");
    passwordInput.focus();
    return;
  }

  loginForm.reset();

  if (persistInput.checked) {
    showSuccess("Login successful! Keep me logged in is enabled.");
  } else {
    showSuccess("Login successful!");
  }
});
