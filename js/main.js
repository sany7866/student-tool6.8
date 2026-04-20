console.log("Main JS Loaded ✅");

// =====================
// CONFIG
// =====================
const WAIT_TIME = 20000; // 20 sec
const LIMIT = 5;

// =====================
// TOOL ACCESS CONTROL
// =====================
function canUseTool(toolName) {

  // ✅ Unlimited tool
  if (toolName === "percentage") return true;

  // ✅ Smart Solver handled internally
  if (toolName === "smart-math") return true;

  return true;
}

// =====================
// RECORD USAGE (OPTIONAL)
// =====================
function recordUsage(toolName) {
  // ❌ Not needed anymore (handled inside solver)
  return;
}

// =====================
// LIMIT MESSAGE UI
// =====================
function showLimitMessage(msg) {
  let el = document.getElementById("limitMsg");

  if (el) {
    el.innerText = msg;

    // auto clear after 3 sec
    setTimeout(() => {
      el.innerText = "";
    }, 3000);

  } else {
    alert(msg);
  }
}

// =====================
// COMMENTS SYSTEM
// =====================

// Load on page start
window.addEventListener("load", function () {
  loadComments();
});

// Load comments
function loadComments() {
  let comments = JSON.parse(localStorage.getItem("comments")) || [];

  let html = "";

  comments.forEach((c, index) => {
    html += `
      <div class="comment-box">
        <strong>${escapeHTML(c.name)}</strong><br>
        <p>${escapeHTML(c.text)}</p>
        <button onclick="deleteComment(${index})">❌ Delete</button>
      </div>
    `;
  });

  document.getElementById("commentsList").innerHTML = html;
}

// Add comment
function addComment() {
  let name = document.getElementById("commentName").value.trim();
  let text = document.getElementById("commentText").value.trim();

  if (!name || !text) {
    alert("Enter name and problem!");
    return;
  }

  let comments = JSON.parse(localStorage.getItem("comments")) || [];

  comments.push({ name, text });

  localStorage.setItem("comments", JSON.stringify(comments));

  document.getElementById("commentName").value = "";
  document.getElementById("commentText").value = "";

  loadComments();
}

// Delete comment
function deleteComment(index) {
  let comments = JSON.parse(localStorage.getItem("comments")) || [];

  comments.splice(index, 1);

  localStorage.setItem("comments", JSON.stringify(comments));

  loadComments();
}

// =====================
// SECURITY FIX 🔥
// =====================
function escapeHTML(str) {
  return str.replace(/[&<>"']/g, function (m) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[m];
  });
}
// =====================
// PERCENTAGE TOOL (TEMP FIX)
// =====================
function loadPercentageTool() {
  document.getElementById("tool-area").innerHTML = `
    <div class="tool-container">
      <h2>📊 Percentage Calculator</h2>

      <input id="totalMarks" placeholder="Enter Total Marks">
      <input id="obtainedMarks" placeholder="Enter Obtained Marks">

      <button onclick="calculatePercentage()">Calculate</button>

      <div id="percentageResult"></div>
    </div>
  `;
}

// =====================
// CALCULATE PERCENTAGE
// =====================
function calculatePercentage() {

  let total = parseFloat(document.getElementById("totalMarks").value);
  let obtained = parseFloat(document.getElementById("obtainedMarks").value);

  if (isNaN(total) || isNaN(obtained) || total <= 0) {
    document.getElementById("percentageResult").innerText = "❌ Invalid input";
    return;
  }

  let percentage = (obtained / total) * 100;

  document.getElementById("percentageResult").innerText =
    `✅ Percentage: ${percentage.toFixed(2)}%`;
}