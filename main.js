// script.js

let display = document.getElementById("display");

function appendValue(value) {

  if (display.innerText === "0") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }

}

function clearDisplay() {
  display.innerText = "0";
}

function calculate() {

  try {

    let expression = display.innerText
      .replace(/÷/g, "/")
      .replace(/×/g, "*");

    let result = eval(expression);

    display.innerText = result;

  } catch (error) {

    display.innerText = "Error";
  }

}


// KEYBOARD ISHLASHI

document.addEventListener("keydown", function(e) {

  let key = e.key;

  // sonlar
  if (!isNaN(key)) {
    appendValue(key);
  }

  // operatorlar
  if (key === "+") {
    appendValue("+");
  }

  if (key === "-") {
    appendValue("-");
  }

  if (key === "*") {
    appendValue("×");
  }

  if (key === "/") {
    appendValue("÷");
  }

  if (key === ".") {
    appendValue(".");
  }

  if (key === "%") {
    appendValue("%");
  }

  // enter
  if (key === "Enter") {
    calculate();
  }

  // backspace
  if (key === "Backspace") {

    display.innerText = display.innerText.slice(0, -1);

    if (display.innerText === "") {
      display.innerText = "0";
    }

  }

  // escape
  if (key === "Escape") {
    clearDisplay();
  }

});