// Simple calculator UI
const displayEl = document.getElementById('display');
let expr = '';

function updateDisplay() {
  displayEl.textContent = expr === '' ? '0' : expr;
}

// Basic validation: allow digits, parentheses, decimal, spaces and these operators: + - * / %
const VALID_RE = /^[0-9+\-*/().%\s]+$/;

function isValidExpression(e) {
  // Normalize repeated operators like '×' or '÷' are not used here (we rely on * and /)
  return VALID_RE.test(e);
}

function calculate(e) {
  if (!isValidExpression(e)) {
    throw new Error('Invalid characters');
  }
  // Evaluate using Function after validation
  // eslint-disable-next-line no-new-func
  return Function(`"use strict"; return (${e})`)();
}

document.querySelectorAll('.keys button').forEach(btn => {
  btn.addEventListener('click', () => {
    const val = btn.dataset.value;
    if (btn.id === 'clear') {
      expr = '';
      updateDisplay();
      return;
    }
    if (btn.id === 'equals') {
      try {
        const result = calculate(expr || '0');
        expr = String(result);
        updateDisplay();
      } catch (err) {
        displayEl.textContent = 'Error';
        expr = '';
      }
      return;
    }
    // append value
    expr += val || btn.textContent;
    updateDisplay();
  });
});

// Keyboard support
window.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || '+-*/().%'.includes(e.key)) {
    expr += e.key;
    updateDisplay();
    return;
  }
  if (e.key === 'Enter') {
    try {
      const result = calculate(expr || '0');
      expr = String(result);
      updateDisplay();
    } catch {
      displayEl.textContent = 'Error';
      expr = '';
    }
    return;
  }
  if (e.key === 'Backspace') {
    expr = expr.slice(0, -1);
    updateDisplay();
    return;
  }
  if (e.key.toLowerCase() === 'c') {
    expr = '';
    updateDisplay();
  }
});

updateDisplay();