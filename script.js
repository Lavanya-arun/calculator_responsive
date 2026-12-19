
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

//  button clicks
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const value = button.textContent;

        if (value === "AC") {
            display.value = "";
        }
        else if (value === "=") {
            calculate();
        }
        else {
            display.value += value;
        }

    });

});

// keyboard input
document.addEventListener("keydown", function(event) {

    const key = event.key;

    if ("0123456789+-*/.".includes(key)) {
        display.value += key;
    }
    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }
    else if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }
    else if (key === "Escape") {
        display.value = "";
    }

});

function calculate() {

    try {
        const result = Function(
            '"use strict"; return (' + display.value + ')'
        )();

        if (typeof result !== "number" || !Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        display.value = result;

    }
    catch {
        display.value = "Error";
    }

}

