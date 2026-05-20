let output = "0";
let previousValue = 0;
let operation = null;
let fullExpression = "";
let display = true;

const buttons = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const operations = ["addition", "subtraction", "multiplication", "division"];

const symbols = {
    "addition": "+",
    "subtraction": "-",
    "multiplication": "*",
    "division": "/"
};

buttons.forEach(function(btn) {
    document.getElementById(btn).onclick = function() {
        if (display) {
            output = btn;
            display = false;
        } else {
            output = output === "0" ? btn : output + btn;
        }
        document.getElementById("output").textContent = fullExpression + output;
    }
});

operations.forEach(function(op) {
    document.getElementById(op).onclick = function() {
        previousValue = parseFloat(output);
        operation = op;
        fullExpression = fullExpression + output + " " + symbols[op] + " ";
        display = true;
        document.getElementById("output").textContent = fullExpression;
    }
});

document.getElementById("equals").onclick = function() {
    if (operation && !display) {
        const currentValue = parseFloat(output);
        let result;
        if (operation === "addition") result = previousValue + currentValue;
        else if (operation === "subtraction") result = previousValue - currentValue;
        else if (operation === "multiplication") result = previousValue * currentValue;
        else if (operation === "division") result = previousValue / currentValue;

        output = String(result);
        fullExpression = "";
        document.getElementById("output").textContent = output;
        operation = null;
        display = true;
    }
};

document.getElementById("clear").onclick = function() {
    output = "0";
    previousValue = 0;
    operation = null;
    fullExpression = "";
    display = true;
    document.getElementById("output").textContent = "0";
};