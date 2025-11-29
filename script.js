function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return b === 0 ? "Error" : a / b; }

function operate(operator, a, b) {
    if (operator === "+") return add(a, b);
    if (operator === "-") return subtract(a, b);
    if (operator === "*") return multiply(a, b);
    if (operator === "/") return divide(a, b);
}

let displayValue = "";
let firstNumber = null;
let secondNumber = null;
let currentOperator = null;

const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.textContent;

        // 1. DIGIT handling
        if (!isNaN(value)) {
            displayValue += value;
            display.textContent = displayValue;
        }

        // 2. OPERATOR handling
        if (["+","-","*","/"].includes(value)) {
            if (displayValue === "") return;

            firstNumber = Number(displayValue);
            currentOperator = value;
            displayValue = "";
        }

        // 3. EQUAL handling
        if (value === "=") {
            if (currentOperator === null || displayValue === "") return;

            secondNumber = Number(displayValue);

            const result = operate(currentOperator, firstNumber, secondNumber);

            display.textContent = result;

            displayValue = String(result);
            firstNumber = result;
            secondNumber = null;
            currentOperator = null;
        }

        // 4. CLEAR handling
        if (value === "C") {
            displayValue = "";
            firstNumber = null;
            secondNumber = null;
            currentOperator = null;
            display.textContent = "0";
        }
    });
});
