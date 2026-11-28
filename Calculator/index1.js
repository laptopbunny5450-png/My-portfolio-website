const display = document.querySelector("#display");
const operatorDisplay = document.querySelector("#operator");
const keys = document.querySelectorAll(".keys");

let firstNumber = "";
let secondNumber = "";
let operator = "";


// ===============================
// ALL BUTTONS
// ===============================

keys.forEach(key => {

    key.addEventListener("click", () => {

        const value = key.innerText;
        const id = key.id;


        // ===============================
        // RESET
        // ===============================

        if (id === "reset") {

            firstNumber = "";
            secondNumber = "";
            operator = "";

            display.innerText = "";
            operatorDisplay.innerText = "";

            return;
        }


        // ===============================
        // BACKSPACE
        // ===============================

        if (id === "Bkps") {

            if (secondNumber !== "") {

                secondNumber = secondNumber.slice(0, -1);

                display.innerText = secondNumber;

            } else {

                firstNumber = firstNumber.slice(0, -1);

                display.innerText = firstNumber;
            }

            return;
        }


        // ===============================
        // NUMBER
        // ===============================

        if (
            !isNaN(value) ||
            value === "."
        ) {

            // Decimal ko ek baar hi allow karo
            if (
                value === "." &&
                display.innerText.includes(".")
            ) {
                return;
            }


            // First number
            if (operator === "") {

                firstNumber += value;

                display.innerText = firstNumber;

            }

            // Second number
            else {

                secondNumber += value;

                display.innerText = secondNumber;
            }

            return;
        }


        // ===============================
        // OPERATORS
        // ===============================

        if (
            value === "+" ||
            value === "-" ||
            value === "*" ||
            value === "/" ||
            value === "%"
        ) {

            // Agar pehle se operator hai
            if (operator !== "" && secondNumber !== "") {

                calculate();

            }


            // Current number ko first number banao
            if (firstNumber === "") {

                firstNumber = display.innerText;
            }


            operator = value;


            // Operator ko top-left me dikhao
            operatorDisplay.innerText = value;


            return;
        }


        // ===============================
        // EQUAL
        // ===============================

        if (value === "=") {

            if (
                firstNumber !== "" &&
                operator !== "" &&
                secondNumber !== ""
            ) {

                calculate();
            }

            return;
        }


        // ===============================
        // SQUARE
        // ===============================

        if (id === "sqr.") {

            let number = Number(display.innerText);

            if (!isNaN(number)) {

                let answer = number * number;

                display.innerText = answer;

                firstNumber = String(answer);
                secondNumber = "";
                operator = "";

                operatorDisplay.innerText = "";
            }

            return;
        }


        // ===============================
        // SQUARE ROOT
        // ===============================

        if (id === "root") {

            let number = Number(display.innerText);

            if (!isNaN(number)) {

                let answer = Math.sqrt(number);

                display.innerText = answer;

                firstNumber = String(answer);
                secondNumber = "";
                operator = "";

                operatorDisplay.innerText = "";
            }

            return;
        }


        // ===============================
        // CUBE
        // ===============================

        if (id === "cube") {

            let number = Number(display.innerText);

            if (!isNaN(number)) {

                let answer = number ** 3;

                display.innerText = answer;

                firstNumber = String(answer);
                secondNumber = "";
                operator = "";

                operatorDisplay.innerText = "";
            }

            return;
        }

    });

});


// =======================================
// CALCULATE FUNCTION
// =======================================

function calculate() {

    let a = Number(firstNumber);
    let b = Number(secondNumber);

    let answer;


    switch (operator) {

        case "+":
            answer = a + b;
            break;

        case "-":
            answer = a - b;
            break;

        case "*":
            answer = a * b;
            break;

        case "/":

            if (b === 0) {

                display.innerText = "Error";

                firstNumber = "";
                secondNumber = "";
                operator = "";

                operatorDisplay.innerText = "";

                return;
            }

            answer = a / b;
            break;

        case "%":
            answer = (a/100) * b;
            break;
    }


    // Answer display
    display.innerText = answer;


    // Answer ko next calculation ka first number banao
    firstNumber = String(answer);

    secondNumber = "";

    // Operator reset
    operator = "";

    operatorDisplay.innerText = "";
}

