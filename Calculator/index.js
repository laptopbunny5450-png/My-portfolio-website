
let result = document.querySelector(".result");

let firstnumber = "";
let secondnumber = "";
let operator = "";
let issecondnumber = false;

// 0 se 9 tak k buttons
for(let i = 0; i <= 9; i++) {

    document.getElementById(i.toString()).addEventListener("click",function () {
        if(issecondnumber) {
            secondnumber += i;
            result.textContent = secondnumber;
        } else{
            firstnumber += i;
            result.textContent = firstnumber;
        }
    });
}

// operators

let operators = ["+", "-", "*", "/"]; 

operators.forEach(function(op) {
    document.getElementById(op).addEventListener("click", function() {
        if(firstnumber === "") return;

        operator = op;
        issecondnumber = true;

        result.textContent = "";
    });
});

// percentage

document.getElementById("%").addEventListener("click", function() {
        if(firstnumber !== "" && issecondnumber) {
            firstnumber = Number(firstnumber)/100;

            result.textContent = firstnumber;
        } else if(
            secondnumber !== ""
        ){
            secondnumber = Number(secondnumber)/100;
            result.textContent = secondnumber;
        }
    });

    //equal button

    document.getElementById("=").addEventListener("click", function() {
        if(firstnumber === "" || secondnumber === "" || operator === "") {
            return;
        }
        let a = Number(firstnumber);
        let b = Number(secondnumber);
        let answer;

        if(operator === "+") {
            answer = a+b;
        }

        else if(operator === "-") {
            answer = a-b;
        }
        else if(operator === "*") {
            answer = a*b;
        }
        else if(operator === "/") {
            if( b === 0) {
                result.textContent = "Cannot divide by 0";
                return;
            }
            answer = a/b;
        }
        result.textContent = answer;

        // Next calculations k liye

        firstnumber = answer.toString();
        secondnumber = "";
        operator = "";
        issecondnumber = false;

    });

    //  Reset

    let resetButton = [...document.querySelectorAll(".keys")]
    .find(button => button.textContent.trim() === "reset");

resetButton.addEventListener("click", function () {

    firstnumber = "";
    secondnumber = "";
    operator = "";
    issecondnumber = false;

    document.querySelector(".result").textContent = "";

});

const display = document.querySelector("#display");

keys.forEach(key => {
    key.addEventListener("click", () => {
        display.innerText += key.innerText;
    });
});