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
  const count = changeCount();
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
  validUserInput();
}

// Physical keyboard
let isKeyPress = false;

document.addEventListener("keydown", (event) => {
  if (isKeyPress || isBlockedKeyboard) return;
  if (
    !btnStart.classList.contains("hidden") ||
    userInput.length >= lengthInput
  ) {
    return;
  }
  isKeyPress = true;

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
      updateUserInput(button.textContent.trim());
      console.log("Handler attached");
      // console.log(`userInput v : ${updateUserInput(button.textContent)}`);
    }
  });
});

let isReapedUsed = true;

function validUserInput() {
  const correctSequence = randomIndices.map((index) =>
    buttons[index].textContent.trim()
  );

  const userSequence = userInput.split("").map((item) => item.trim());

  console.log(`const correctSequence :${correctSequence} `);
  console.log(`const user Sequence :${userSequence}`);
  console.log(`type userSequence: ${typeof userSequence}`);
  console.log(`type correctSequence: ${typeof correctSequence}`);

  for (let i = 0; i < userSequence.length; i += 1) {
    if (userSequence[i] !== correctSequence[i]) {
      console.log(`userSequence ${i}:${userSequence[i]}`);
      console.log(`correctSequence ${i}:${correctSequence[i]} `);
      if (isReapedUsed) {
        isReapedUsed = false;
        showMessage("you  have last chance");
        lightingRandomButton();
        return true;
      } else {
        resetGame();
        showMessage("you lues, game over");
        return false;
      }
    }
  }

  if (userSequence.length === correctSequence.length) {
    console.log(`userInput:${userSequence} `);
    console.log(`correctSequence:${correctSequence} `);
    showMessage("You lucky! Press 'Close' to continue.");
    nextRound();
  }
  return null;
}

function nextRound() {
  round += 1;
  count += 2;
  input.textContent = "";
  userInput = "";
  randomIndices.length = 0;
  randomButtons(round, count);
  lightingRandomButton();
}

function resetGame() {
  round = 1;
  count = 2;
  input.textContent = "";
  userInput = "";
  randomIndices.length = 0;
  toggleButtonState(false);
  isReapedUsed = true;
  // randomButtons(round, count);
  // lightingRandomButton();
}

const repeatGame = document.querySelector(".button_repeat");
repeatGame.addEventListener("click", () => {
  if (!isReapedUsed) return;
  isReapedUsed = false;
  lightingRandomButton();
});

function createPopup(text) {
  const background = document.createElement("div");
  background.classList.add("background-popup", "hidden-none");

  const popup = document.createElement("div");
  popup.classList.add("popup");

  const popupContent = document.createElement("p");
  popupContent.classList.add("popup-content");
  popupContent.textContent = text;

  const closePopup = document.createElement("button");
  closePopup.classList.add("close-popup");
  closePopup.textContent = "Close";

  popup.append(popupContent, closePopup);
  background.append(popup);
  document.body.append(background);

  closePopup.addEventListener("click", () => {
    background.classList.add("hidden-none");
  });
  return background;
}

function showMessage(text) {
  const background = createPopup(text);
  background.classList.remove("hidden-none");
}
