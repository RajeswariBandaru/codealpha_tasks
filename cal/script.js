const display = document.getElementById('display');
const buttons = document.querySelector('.buttons');
let expression = "";

buttons.addEventListener('click', e => {
  const btn = e.target;
  if (!btn.matches('button')) return;

  const action = btn.dataset.action;
  const value = btn.textContent;

  if (!action) {
    expression += value;
    display.value = expression;
  } else if (action === 'clear') {
    expression = "";
    display.value = "";
  } else if (action === 'back') {
    expression = expression.slice(0, -1);
    display.value = expression;
  } else if (action === 'operator') {
    const operator = value === '×' ? '*' :
                     value === '÷' ? '/' :
                     value === '−' ? '-' : value;
    expression += operator;
    display.value = expression;
  } else if (action === 'equal') {
    try {
      expression = eval(expression).toString();
      display.value = expression;
    } catch {
      display.value = "Error";
      expression = "";
    }
  }
});

// ✅ Keyboard Support
document.addEventListener('keydown', e => {
  const key = e.key;

  if (!isNaN(key) || key === ".") {
    expression += key;
    display.value = expression;
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    expression += key;
    display.value = expression;
  } else if (key === "Enter" || key === "=") {
    try {
      expression = eval(expression).toString();
      display.value = expression;
    } catch {
      display.value = "Error";
      expression = "";
    }
  } else if (key === "Backspace") {
    expression = expression.slice(0, -1);
    display.value = expression;
  } else if (key.toLowerCase() === "c") {
    expression = "";
    display.value = "";
  }
});