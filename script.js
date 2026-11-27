const inputA = document.getElementById("a");
const inputB = document.getElementById("b");
const operation = document.getElementById("op");
const result = document.getElementById("result");

function calculate(a, b, op) {
    switch (op) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            return b === 0 ? "Деление на ноль" : a / b;
        default:
            return "Неизвестная операция";
    }
}

document.getElementById("calc").addEventListener("click", () => {
    const a = parseFloat(inputA.value);
    const b = parseFloat(inputB.value);
    if (Number.isNaN(a) || Number.isNaN(b)) {
        result.textContent = "Введите оба числа";
        return;
    }
    const value = calculate(a, b, operation.value);
    // result.textContent = "Результат: " + value;
    result.textContent = "Результат: " + undefinedVariable;
});

document.getElementById("clear").addEventListener("click", () => {
    inputA.value = "";
    inputB.value = "";
    result.textContent = "";
});