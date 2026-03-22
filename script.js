document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (name === "" || email === "" || password === "" || confirmPassword === "") {
    alert("All registration fields are required.");
    return;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Enter a valid email address.");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  alert("Registration successful!");
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let loginEmail = document.getElementById("loginEmail").value.trim();
  let loginPassword = document.getElementById("loginPassword").value.trim();

  if (loginEmail === "" || loginPassword === "") {
    alert("All login fields are required.");
    return;
  }

  alert("Login successful!");
});