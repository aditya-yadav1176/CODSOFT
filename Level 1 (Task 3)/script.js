const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let input = "";
const operators = ["+", "-", "*", "/"];

function updateDisplay() {
  display.value = input || "0";
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    handleInput(button.innerText);
  });
});

document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key)) handleInput(key);
  if (operators.includes(key)) handleInput(key);
  if (key === ".") handleInput(".");
  if (key === "Enter") handleInput("=");
  if (key === "Backspace") {
    input = input.slice(0, -1);
    updateDisplay();
  }

  if (key === "Escape") handleInput("AC");
});

function handleInput(value) {
  if (value === "AC") {
    input = "";
    updateDisplay();
    return;
  }

  if (value === "DEL") {
    input = input.slice(0, -1);
    updateDisplay();
    return;
  }

  if (value === "=") {
    if (input === "") return;

    const lastChar = input.slice(-1);
    if (operators.includes(lastChar)) {
      input = input.slice(0, -1);
    }

    try {
      input = eval(input).toString();
    } catch {
      return;
    }

    updateDisplay();
    return;
  }

  const lastChar = input.slice(-1);

  if (operators.includes(value) && operators.includes(lastChar)) {
    input = input.slice(0, -1) + value;
    updateDisplay();
    return;
  }

  if (input === "" && operators.includes(value)) return;

  if (value === ".") {
    const parts = input.split(/[\+\-\*\/]/);
    if (parts[parts.length - 1].includes(".")) return;
  }

  input += value;
  updateDisplay();
}
