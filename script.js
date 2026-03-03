const display = document.getElementById("schermo");
const buttons = document.querySelectorAll("button");

let currentValue = "";
let previousValue = "";
let operator = null;

function updateDisplay(value) {
  display.value = value || "0";
}

function handleNumber(num) {
  currentValue += num;
  updateDisplay(currentValue);
}

function handleOperator(op) {
  if (currentValue === "" && previousValue === "") return;

  if (previousValue === "") {
    previousValue = currentValue;
  } else if (currentValue !== "") {
    const result = calculate();
    previousValue = result.toString();
    updateDisplay(previousValue);
  }

  currentValue = "";
  operator = op;
}

function calculate() {
  const a = parseFloat(previousValue);
  const b = parseFloat(currentValue);

  if (isNaN(a) || isNaN(b)) return a;

  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      return b === 0 ? 0 : a / b;
    default:
      return b;
  }
}

function handleEqual() {
  if (!operator || currentValue === "" || previousValue === "") return;

  const result = calculate();
  updateDisplay(result);

  currentValue = result.toString();
  previousValue = "";
  operator = null;
}

function clearAll() {
  currentValue = "";
  previousValue = "";
  operator = null;
  updateDisplay("");
}

buttons.forEach((btn) => {
  const text = btn.textContent.trim();

  if (!isNaN(text)) {
    btn.addEventListener("click", () => handleNumber(text));
  } else if (["+", "-", "×", "÷"].includes(text)) {
    btn.addEventListener("click", () => handleOperator(text));
  } else if (text === "=") {
    btn.addEventListener("click", handleEqual);
  } else if (text === "C") {
    btn.addEventListener("click", clearAll);
  }
});

updateDisplay("");
