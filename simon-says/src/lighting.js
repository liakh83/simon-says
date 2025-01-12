import { btnEasy } from "./variables.js";
import { btnMedium } from "./variables.js";
import { btnHard } from "./variables.js";
import { buttonsNumber } from "./variables.js";
import { buttonsLetter } from "./variables.js";
import { btnStart } from "./variables.js";
import { input } from "./variables.js";

let count = 0;
let round = 2;
let userInput = "";
let isBlockedKeyboard = false;
const buttons = document.querySelectorAll(".keyboard__button");

function toggleButtonState(disable) {
  buttons.forEach((button) => {
    if (disable) {
      button.classList.add("disable");
    } else {
      button.classList.remove("disable");
    }
  });
  isBlockedKeyboard = disable;
}

export function changeCount() {
  if (btnEasy.classList.contains("button_active")) {
    count = 10;
  } else if (btnMedium.classList.contains("button_active")) {
    count = 26;
  } else if (btnHard.classList.contains("button_active")) {
    count = 36;
  }
  return count;
}

changeCount();

const randomIndices = [];
function randomButtons(round, count) {
  while (randomIndices.length < round) {
    const randomIndex = Math.floor(Math.random() * count);
    if (!randomIndices.includes(randomIndex)) {
      randomIndices.push(randomIndex);
    }
  }
}

randomButtons(round, count);

const lengthInput = randomIndices.length;

export function lightingRandomButton() {
  let buttons;
  if (btnEasy.classList.contains("button_active")) {
    buttons = buttonsNumber;
  } else if (btnMedium.classList.contains("button_active")) {
    buttons = buttonsLetter;
  } else if (btnHard.classList.contains("button_active")) {
    buttons = [...buttonsLetter, ...buttonsNumber];
  }
  toggleButtonState(true);

  randomIndices.forEach((index, step) => {
    setTimeout(() => {
      buttons[index].classList.add("light");
      setTimeout(() => {
        buttons[index].classList.remove("light");
        if (step === lengthInput - 1) {
          toggleButtonState(false);
        }
      }, 400);
    }, step * 400);
  });
}

let lengthUserInput = userInput.length;

function updateUserInput(char) {
  userInput += char;
  input.textContent = userInput;
  if (lengthInput === lengthUserInput) {
    validUserInput();
  }
}

// Physical keyboard
let isKeyPress = false;
document.addEventListener("keydown", (event) => {
  if(isKeyPress) return;
  if (isBlockedKeyboard) return;
  if (
    !btnStart.classList.contains("hidden") ||
    userInput.length >= lengthInput
  ) {
    return;
  }
  const code = event.code;
  console.log(code);
  if (code.startsWith("Key") || code.startsWith("Digit")) {
    const char = code.startsWith("Key") ? code.slice(3) : code.slice(5);
    input.textContent += char;
    updateUserInput(char);
    console.log(`userInput p : ${updateUserInput(char)}`);
  }
});

document.addEventListener("keyup", (event) => {
  isKeyPress = false;
});

// Virtual keyboard
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (lengthUserInput < lengthInput) {
      updateUserInput(button.textContent);
      console.log(`userInput v : ${updateUserInput(button.textContent)}`);
    }
  });
});
