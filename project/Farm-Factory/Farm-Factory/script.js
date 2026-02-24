// Simple simulated login system for Factory-to-Farmers App
// Factory-to-Farmers Login Logic (Connected to Dashboard)
// 🌿 Hide splash after animation completes
window.addEventListener("load", () => {
  const splash = document.getElementById("splash");
  setTimeout(() => splash.style.display = "none", 4500);
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const status = document.getElementById("status");

  // Demo user accounts (you can replace with real backend later)
  const users = [
    { email: "farmer@f2f.com", password: "farmer123", role: "Farmer" },
    { email: "factory@f2f.com", password: "factory123", role: "Factory" },
    { email: "admin@f2f.com", password: "admin123", role: "Admin" },
  ];

  // Check if user exists
  const foundUser = users.find(
    (u) => u.email === email && u.password === password
  );

  if (foundUser) {
    status.style.color = "green";
    status.textContent = `Login successful! Redirecting...`;

    // Redirect to main dashboard and pass role in URL
    setTimeout(() => {
      window.location.href = `dashboard.html?role=${foundUser.role}`;
    }, 1000);
  } else {
    status.style.color = "red";
    status.textContent = "Invalid credentials. Try again.";
  }
});
const baseURL = "http://127.0.0.1:5000";  // backend address

async function loginUser() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${baseURL}/api/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({email, password})
  });

  const data = await res.json();
  if (res.ok) {
    alert(data.message);
    window.location.href = "dashboard.html";
  } else {
    alert(data.error);
  }
}

