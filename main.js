const display = document.getElementById('display');
let expression = '';

function appendValue(value) {
  if (display.innerText === '0' || display.innerText === 'Error') {
    expression = '';
    expression += (value === '*') ? '×' : value;
  } else {
    expression += (value === '*') ? '×' : value;
  }
  display.innerText = expression;
}

function clearDisplay() {
  expression = '';
  display.innerText = '0';
}

function calculate() {
  try {
    const evalExpr = expression.replace(/÷/g, '/').replace(/×/g, '*');
    const result = eval(evalExpr);
    display.innerText = result;
    expression = result.toString();
  } catch (e) {
    display.innerText = 'Error';
    expression = '';
  }
}
/**Github */