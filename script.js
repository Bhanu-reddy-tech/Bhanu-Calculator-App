const display = document.getElementById("display");
let expression = "";
 
function addNumber(num) {
  expression += num;
  display.value = expression;
}
 
function addOperator(op) {
  if (expression === "") {
    return;
  }
 
  const lastChar = expression.slice(-1);
 
  if ("+-*/".includes(lastChar)){
     return;
  }
 
  expression += op;
  display.value = expression;
}
 
function clearAll() {
  expression = "";
  display.value = "";
}
 
function calculate() {
  try {
    const result = evaluateExpression(expression);
    display.value = result;
    expression = result.toString();
 }
 
 catch {
    display.value = "Error";
    expression = "";
  }
}
 
function backspace() {
 
  if(expression.length === 0) {
     return;
  }
 
  expression = expression.slice(0, -1);
  display.value = expression;
}
 
function evaluateExpression(exp) {
  const numbers = [];
  const operators = [];
  let num = "";
 
  for (let ch of exp) {
    if (!isNaN(ch) || ch === ".") {
      num += ch;
    }
 
    else {
      numbers.push(parseFloat(num));
      num = "";
 
      while (operators.length &&
        precedence(operators.at(-1)) >= precedence(ch)) {
        process(numbers, operators);
      }
      operators.push(ch);
    }
  }
 
  numbers.push(parseFloat(num));
 
  while (operators.length) {
    process(numbers, operators);
  }
 
  return numbers[0];
}
 
function precedence(op) {
  return op === "+" || op === "-" ? 1 : 2;
}
 
function process(numbers, operators) {
  const b = numbers.pop();
  const a = numbers.pop();
  const op = operators.pop();
 
  switch (op) {
    case "+": numbers.push(a + b); break;
    case "-": numbers.push(a - b); break;
    case "*": numbers.push(a * b); break;
    case "/": numbers.push(a / b); break;
  }
}
 
 