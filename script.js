function sayHello() {
  const name = document.getElementById("nameInput").value;
  const greeting = document.getElementById("greeting");
  greeting.textContent = name ? `Hello, ${name}!` : "Please enter your name.";
}

function changeBackground() {
  document.body.style.backgroundColor = "lightblue";
}

function printNumbers() {
  let output = "";
  for (let i = 1; i <= 5; i++) {
    output += i + " ";
  }
  document.getElementById("numberOutput").textContent = output;
}

function toggleMessage() {
  const msg = document.getElementById("secretMessage");
  msg.style.display = msg.style.display === "none" ? "block" : "none";
}

// ----------- Form Validation for User Registration -------------

// Wait for DOM to load before attaching event listeners
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const messageEl = document.getElementById("message");

  form.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form submission

    // Get input values trimmed
    const username = form.username.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value.trim();

    // Simple email regex pattern for validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validation checks
    if (!username) {
      messageEl.style.color = "red";
      messageEl.textContent = "Username is required.";
      form.username.focus();
      return;
    }

    if (!email) {
      messageEl.style.color = "red";
      messageEl.textContent = "Email is required.";
      form.email.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      messageEl.style.color = "red";
      messageEl.textContent = "Please enter a valid email address.";
      form.email.focus();
      return;
    }

    if (!password) {
      messageEl.style.color = "red";
      messageEl.textContent = "Password is required.";
      form.password.focus();
      return;
    }

    if (password.length < 6) {
      messageEl.style.color = "red";
      messageEl.textContent = "Password must be at least 6 characters long.";
      form.password.focus();
      return;
    }

    // If all validations pass
    messageEl.style.color = "green";
    messageEl.textContent = "Registration successful!";

    // Optionally, clear the form
    form.reset();
  });

  // Real-time email validation (optional enhancement)
  form.email.addEventListener("input", () => {
    const email = form.email.value.trim();
    if (email && !emailPattern.test(email)) {
      messageEl.style.color = "red";
      messageEl.textContent = "Invalid email format (real-time check).";
    } else {
      messageEl.textContent = "";
    }
  });
});
