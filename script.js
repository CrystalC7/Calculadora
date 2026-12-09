const display = document.querySelector(".display");
const operators = document.querySelectorAll(".operator");
const numbers = document.querySelectorAll(".number");
const decimal = document.querySelector(".decimal");

let saveValue = "";

numbers.forEach((element) => {
    element.addEventListener("click", () => {
        if (saveValue === "0") {
            saveValue = element.innerText;
        } else {
            saveValue += element.innerText;
        }
        display.innerText = saveValue;
    });
});

operators.forEach((element) => {
    element.addEventListener("click", () => {
        if (saveValue === "") return;

        const checkOpr = display.innerText.slice(-1);
        if ("+-%*/".includes(checkOpr)) {
            return;
        }

        saveValue += element.innerText;
        display.innerText = saveValue;
    });
});

decimal.addEventListener("click", () => {
    const currentNumber = display.innerText.split(/[+%*/-]/).pop();
    if (currentNumber.includes(".")) {
        return;
    }
    if (saveValue === "") {
        saveValue = "0.";
    } else {
        saveValue += ".";
    }
    display.innerText = saveValue;
});

document.querySelector(".equal").addEventListener("click", () => {
    if (saveValue === "") return;

    try {
        const result = eval(display.innerText);
        if (!Number.isFinite(result)) {
            saveValue = "";
            display.innerText = "Error";
            return;
        }
        saveValue = String(result);
        display.innerText = saveValue;
    } catch {
        saveValue = "";
        display.innerText = "Error";
    }
});

document.getElementById("clear").addEventListener("click", () => {
    saveValue = "";
    display.innerText = "0";
});

document.getElementById("del").addEventListener("click", () => {
    saveValue = display.innerText.slice(0, -1);
    if (saveValue === "") {
        display.innerText = "0";
    } else {
        display.innerText = saveValue;
    }
});
