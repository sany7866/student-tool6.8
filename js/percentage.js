// =====================
// LOAD SIMPLE PERCENTAGE TOOL ✅
// =====================
function loadPercentageTool(){
  document.getElementById("tool-area").innerHTML = `
    <div class="tool-container">
      <h2>📊 Percentage Calculator</h2>

      <p class="info-text">Enter Total Marks and Obtained Marks</p>

      <input id="totalMarks" type="number" placeholder="Total Marks">
      <input id="obtainedMarks" type="number" placeholder="Obtained Marks">

      <button onclick="calculatePercentage()">Calculate</button>
      <button onclick="clearPercentage()">Clear</button>

      <div id="percentageResult"></div>
    </div>
  `;
}

// =====================
// CALCULATE
// =====================
function calculatePercentage(){

  let total = parseFloat(document.getElementById("totalMarks").value);
  let obtained = parseFloat(document.getElementById("obtainedMarks").value);
  let resultBox = document.getElementById("percentageResult");

  if(isNaN(total) || isNaN(obtained)){
    resultBox.innerText = "❌ Enter valid numbers";
    return;
  }

  if(total <= 0){
    resultBox.innerText = "❌ Total must be greater than 0";
    return;
  }

  if(obtained > total){
    resultBox.innerText = "❌ Obtained cannot be greater than total";
    return;
  }

  let percentage = (obtained / total) * 100;

  resultBox.innerText = `✅ Percentage: ${percentage.toFixed(2)}%`;
}

// =====================
// CLEAR
// =====================
function clearPercentage(){
  document.getElementById("totalMarks").value = "";
  document.getElementById("obtainedMarks").value = "";
  document.getElementById("percentageResult").innerText = "";
}