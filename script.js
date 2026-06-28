let firstNumber;
let operator;

function setOperator(op) {
    firstNumber = document.getElementById("input").value;
    operator = op;
    document.getElementById("input").value = "";
}

function calculate() {
    let secondNumber = document.getElementById("input").value;
    let result;

    if (operator === "+") {
        result = Number(firstNumber) + Number(secondNumber);
    } 
    else if (operator === "-") {
        result = Number(firstNumber) - Number(secondNumber);
    } 
    else if (operator === "*") {
        result = Number(firstNumber) * Number(secondNumber);
    } 
    else if (operator === "/") {
        result = Number(firstNumber) / Number(secondNumber);
    }
    

    document.getElementById("result").innerText = "Result: " + result;
}

function clearAll() {
    document.getElementById("input").value = "";
    document.getElementById("result").innerText = "";
    firstNumber = "";
    operator = "";
}
