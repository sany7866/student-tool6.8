console.log("Tools Control Loaded ✅");

// =====================
// SIMPLE ACCESS CONTROL
// =====================
function canUseTool(toolName) {

  // ✅ Percentage = Unlimited
  if (toolName === "percentage") {
    updateUsageUI("Unlimited");
    return true;
  }

  // ✅ Smart Solver handled internally (NO LIMIT HERE)
  if (toolName === "smart-math") {
    return true;
  }

  return true;
}

// =====================
// RECORD USAGE (DISABLED)
// =====================
function recordUsage(toolName) {
  // ❌ No tracking here (handled in smart solver)
  return;
}

// =====================
// LIMIT MESSAGE UI
// =====================
function showLimitMessage(msg) {
  let el = document.getElementById("limitMsg");

  if (!el) {
    alert(msg);
    return;
  }

  el.innerText = msg;

  // auto hide after 3 sec
  setTimeout(() => {
    el.innerText = "";
  }, 3000);
}

// =====================
// GLOBAL COUNTER UI
// =====================
function updateUsageUI(text) {
  let el = document.getElementById("usageCounter");
  if (!el) return;

  el.innerText = text;
}

// =====================
// TOOL BUTTON UI LOCK
// =====================
function updateToolUI() {
  const tools = document.querySelectorAll("[data-tool]");

  tools.forEach(btn => {
    btn.classList.remove("locked");
    btn.disabled = false;
  });
}

// =====================
// PLAN SYSTEM (FUTURE USE 💰)
// =====================
function getUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || null;
  } catch {
    return null;
  }
}

function saveUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

function openPlanModal() {
  let modal = document.getElementById('planModal');
  if (modal) modal.style.display = 'flex';
}

function closePlanModal() {
  let modal = document.getElementById('planModal');
  if (modal) modal.style.display = 'none';
}

function selectPlan(type, duration, price) {
  let user = getUser();

  if (!user) {
    alert("⚠️ Please login first");
    return;
  }

  user.plan = type;
  user.planDuration = duration;
  user.planPrice = price;
  user.planActivated = false;

  saveUser(user);

  alert(`✅ ${type.toUpperCase()} Plan Selected (${duration}) - $${price}`);

  let paymentArea = document.getElementById('paymentArea');
  if (paymentArea) {
    paymentArea.innerHTML = `<p>💳 Complete Payment: $${price}</p>`;
  }
}