// =====================
// LIMIT SYSTEM
// =====================
let smartUsage = parseInt(localStorage.getItem("smartUsage")) || 0;
let maxUsage = 5;
let cooldown = false;
let cooldownInterval = null;
let lastReset = parseInt(localStorage.getItem("smartResetTime")) || Date.now();

function checkReset(){
  let now = Date.now();
  if(now - lastReset > 12 * 60 * 60 * 1000){
    smartUsage = 0;
    localStorage.setItem("smartUsage", 0);
    localStorage.setItem("smartResetTime", now);
  }
}

// =====================
// COOLDOWN
// =====================
function startCooldown(){
  if(cooldown) return;

  cooldown = true;
  let time = 20;

  const timerBox = document.getElementById("cooldownTimer");

  if(cooldownInterval) clearInterval(cooldownInterval);

  cooldownInterval = setInterval(()=>{
    if(timerBox) timerBox.innerText = `Wait ${time}s...`;
    time--;

    if(time < 0){
      clearInterval(cooldownInterval);
      cooldown = false;
      if(timerBox) timerBox.innerText = "";
    }
  },1000);
}

// =====================
// COUNTER
// =====================
function updateCounter(){
  let el = document.getElementById("usageCounter");
  if(el){
    el.innerText = smartUsage >= maxUsage ? "Limit Reached (5/5)" : `${smartUsage}/5`;
  }
}

// =====================
// SAFE EVAL
// =====================
function safeEval(expr){
  try {
    if(!/^[0-9+\-*/().%^√\s]+$/.test(expr)){
      throw new Error("Invalid");
    }

    let clean = expr
      .replace(/×/g,"*")
      .replace(/÷/g,"/")
      .replace(/\^/g,"**")
      .replace(/sqrt\(([^)]+)\)/gi,"Math.sqrt($1)");

    return Function('"use strict";return (' + clean + ')')();

  } catch {
    throw new Error("Invalid Expression");
  }
}

// =====================
// DETECT TYPE
// =====================
function detectType(input){
  if(/x\^2/.test(input)) return "quadratic";
  if(/sin|cos|tan/.test(input)) return "trigonometry";
  if(/d\/dx/.test(input)) return "derivative";
  if(/integrate|∫/.test(input)) return "integral";
  if(input.includes("=") && input.includes(",")) return "linear";
  return "general";
}

// =====================
// TEACHER STEPS
// =====================
function buildTeacherSteps(type, data){
  let steps = [];

  if(type==="quadratic"){
    let {a,b,c,D,x1,x2} = data;
    steps.push(`📘 Given: ${a}x² + ${b}x + ${c} = 0`);
    steps.push(`📗 Formula: (-b ± √(b² - 4ac))/2a`);
    steps.push(`📙 D = ${D}`);
    steps.push(`📕 x₁ = ${x1}, x₂ = ${x2}`);
  }

  if(type==="trigonometry"){
    let {func,deg,result} = data;
    steps.push(`📘 ${func}(${deg}°)`);
    steps.push(`📗 Convert to radians`);
    steps.push(`📙 Answer = ${result}`);
  }

  if(type==="derivative"){
    let {a,n,result} = data;
    steps.push(`📘 ${a}x^${n}`);
    steps.push(`📗 Rule: n·x^(n-1)`);
    steps.push(`📙 Answer = ${result}`);
  }

  if(type==="integral"){
    let {n,result} = data;
    steps.push(`📘 ∫x^${n} dx`);
    steps.push(`📗 Rule: x^(n+1)/(n+1)`);
    steps.push(`📙 Answer = ${result} + C`);
  }

  if(type==="linear"){
    let {x,y} = data;
    steps.push(`📘 Solve system`);
    steps.push(`📙 x = ${x}, y = ${y}`);
  }

  return steps;
}

// =====================
// LOAD UI
// =====================
function loadSmartSolver(){
  document.getElementById("tool-area").innerHTML = `
    <h2>🧠 Smart Math Solver PRO</h2>

    <input id="smartInput" placeholder="Type any math question..." />

    <button onclick="solveSmartMath()">Solve</button>
    <button onclick="clearSmart()">Clear</button>

    <div id="usageCounter"></div>
    <div id="cooldownTimer"></div>

    <div id="result"></div>
    <div id="steps"></div>

    <h4>History</h4>
    <div id="history"></div>
  `;

  document.getElementById("smartInput").addEventListener("keypress", e=>{
    if(e.key==="Enter") solveSmartMath();
  });

  checkReset();
  updateCounter();
  loadHistory();
}

// =====================
// MAIN SOLVER (FIXED)
// =====================
function solveSmartMath(){

  checkReset();

  if(cooldown){
    alert("⏳ Wait...");
    return;
  }

  if(smartUsage >= maxUsage){
    startCooldown();
  } else {
    smartUsage++;
    localStorage.setItem("smartUsage", smartUsage);
  }

  updateCounter();

  let inputRaw = document.getElementById("smartInput").value.trim();
  if(!inputRaw) return alert("Enter question!");

  let input = inputRaw.toLowerCase();

  try{
    let type = detectType(input);

    // QUADRATIC
    if(type==="quadratic"){
      let m = input.match(/([\-]?\d*)x\^2([+\-]?\d*)x([+\-]?\d+)/);
      if(!m) throw new Error("Invalid quadratic");

      let a=parseFloat(m[1]||1);
      let b=parseFloat(m[2]||1);
      let c=parseFloat(m[3]);

      let D = b*b - 4*a*c;
      let x1 = (-b + Math.sqrt(D))/(2*a);
      let x2 = (-b - Math.sqrt(D))/(2*a);

      let steps = buildTeacherSteps("quadratic",{a,b,c,D,x1,x2});
      return showFinal(`✅ x=${x1}, x=${x2}`, steps, inputRaw);
    }

    // TRIG
    if(type==="trigonometry"){
      let m = input.match(/(sin|cos|tan)\((\d+)\)/);
      if(!m) throw new Error("Invalid trig");

      let func=m[1];
      let deg=parseFloat(m[2]);
      let result=Math[func](deg*Math.PI/180).toFixed(4);

      let steps = buildTeacherSteps("trigonometry",{func,deg,result});
      return showFinal(`✅ ${result}`, steps, inputRaw);
    }

    // DERIVATIVE
    if(type==="derivative"){
      let m=input.match(/(\d*)x\^(\d+)/);
      if(!m) throw new Error("Invalid derivative");

      let a=parseFloat(m[1]||1);
      let n=parseFloat(m[2]);
      let result=`${a*n}x^${n-1}`;

      let steps = buildTeacherSteps("derivative",{a,n,result});
      return showFinal(`✅ ${result}`, steps, inputRaw);
    }

    // INTEGRAL
    if(type==="integral"){
      let m=input.match(/x\^(\d+)/);
      if(!m) throw new Error("Invalid integral");

      let n=parseInt(m[1]);
      let result=`x^${n+1}/${n+1}`;

      let steps = buildTeacherSteps("integral",{n,result});
      return showFinal(`✅ ${result} + C`, steps, inputRaw);
    }

    // LINEAR
    if(type==="linear"){
      let clean=inputRaw.replace(/\s+/g,"");
      let [e1,e2]=clean.split(",");

      function parse(eq){
        let m = eq.match(/([\-]?\d*)x([+\-]?\d*)y=([\-]?\d+)/);
        if(!m) throw new Error("Invalid equation");

        let a = parseFloat(m[1] || 1);
        let b = parseFloat(m[2] || 1);
        let c = parseFloat(m[3]);

        return {a,b,c};
      }

      let eq1 = parse(e1);
      let eq2 = parse(e2);

      let D = eq1.a*eq2.b - eq2.a*eq1.b;
      let x = (eq1.c*eq2.b - eq2.c*eq1.b)/D;
      let y = (eq1.a*eq2.c - eq2.a*eq1.c)/D;

      let steps = buildTeacherSteps("linear",{x,y});
      return showFinal(`✅ x=${x}, y=${y}`, steps, inputRaw);
    }

    // GENERAL
    let result=safeEval(inputRaw);
    return showFinal(`✅ ${result}`, [`Answer = ${result}`], inputRaw);

  } catch(e){
    console.error(e);
    document.getElementById("result").innerText="❌ Error";
  } finally {
    startCooldown();
  }
}

// =====================
// OUTPUT
// =====================
function showFinal(answer, steps, inputRaw){
  document.getElementById("result").innerText = answer;

  document.getElementById("steps").innerHTML =
    steps.map(s=>`<p>${s}</p>`).join("");

  saveHistory(inputRaw, answer.replace("✅ ",""));
}

// =====================
// HISTORY
// =====================
function saveHistory(q,a){
  let h = JSON.parse(localStorage.getItem("mathHistory")) || [];
  h.unshift({q,a});
  if(h.length>10) h.pop();
  localStorage.setItem("mathHistory", JSON.stringify(h));
}

function loadHistory(){
  let box=document.getElementById("history");
  if(!box) return;

  let h=JSON.parse(localStorage.getItem("mathHistory")) || [];

  box.innerHTML = h.length
    ? h.map(i=>`<p onclick="reuseHistory(\`${i.q}\`)">🧮 ${i.q} = <b>${i.a}</b></p>`).join("")
    : "<p>No history</p>";
}

function reuseHistory(v){
  document.getElementById("smartInput").value=v;
  solveSmartMath();
}

function clearSmart(){
  document.getElementById("smartInput").value="";
  document.getElementById("result").innerText="";
  document.getElementById("steps").innerHTML="";
}