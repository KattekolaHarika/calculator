#!/usr/bin/env node
// Simple CLI calculator for Node.js
// Run: node index.js

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: 'calc> '
});

// Basic validation: allow digits, whitespace, decimal point, parentheses and these operators:
// + - * / % ** //
const VALID_RE = /^[0-9+\-*/().%\s]+$/;

function isValidExpression(expr) {
  // Allow " ** " and "//" by removing them temporarily for validation
  const normalized = expr.replace(/\*\*/g, '').replace(/\/\//g, '');
  return VALID_RE.test(normalized);
}

function evaluate(expr) {
  if (!isValidExpression(expr)) {
    throw new Error('Expression contains invalid characters.');
  }
  // Be cautious: using Function is similar to eval; validation above helps.
  // This supports ** and // in modern Node if used; we rely on JS eval for numbers.
  // Replace '//' with Math.trunc(a / b) equivalent not implemented here; keep warning.
  // For safety, we disallow letters and function calls via validation.
  // Note: '//' is not a JS operator; users should use Math.floor or integer division not supported here.
  // We'll support **, %, +, -, *, /, and parentheses.
  // Use Function to evaluate.
  // eslint-disable-next-line no-new-func
  return Function(`"use strict"; return (${expr})`)();
}

console.log("Simple Calculator — enter expressions (type 'exit' or Ctrl+C to quit)");
rl.prompt();

rl.on('line', (line) => {
  const input = line.trim();
  if (!input) {
    rl.prompt();
    return;
  }
  if (input.toLowerCase() === 'exit' || input.toLowerCase() === 'quit') {
    rl.close();
    return;
  }
  try {
    const result = evaluate(input);
    console.log(result);
  } catch (err) {
    console.log('Error:', err.message || err);
  }
  rl.prompt();
}).on('close', () => {
  console.log('Bye!');
  process.exit(0);
});