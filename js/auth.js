// =====================
// GET / SAVE USER
// =====================
function getUser() {
  const u = localStorage.getItem("user");
  return u ? JSON.parse(u) : null;
}
function saveUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

// =====================
// LOGOUT
// =====================
function logout() {
  localStorage.removeItem("user");
  location.reload();
}

// =====================
// UPDATE NAVBAR
// =====================
function updateNavbar() {
  const nav = document.getElementById("nav-links");
  const user = getUser();
  if (!nav) return;

  if (user) {
    nav.innerHTML = `
      <a href="index.html">Home</a>
      <a href="dashboard.html">Dashboard</a>
      <a href="#" onclick="logout()">Logout</a>
    `;
  } else {
    nav.innerHTML = `
      <a href="index.html">Home</a>
      <a href="login.html">Login</a>
      <a href="signup.html">Signup</a>
    `;
  }
}

// =====================
// CHECK LOGIN (Protected Pages)
// =====================
function checkLogin() {
  const user = getUser();
  if (!user) window.location.href = "index.html";
}