import * as variables from "./variables.js";

let round = 2;
let userInput = "";
let isBlockedKeyboard = false;
const buttons = document.querySelectorAll(".keyboard__button");

function toggleButtonState(disable) {
  buttons.forEach((button) => {
    if (disable) {
      button.classList.add("disable");
      variables.btnNewGame.classList.add("disable");
      variables.btnRepeat.classList.add("disable");
    } else {
      button.classList.remove("disable");
      variables.btnNewGame.classList.remove("disable");
      variables.btnRepeat.classList.add("disable");
    }
  });
  isBlockedKeyboard = disable;
}

let randomIndices = [];

function randomButtons(round) {
  let count;
  if (variables.btnEasy.classList.contains("button_active")) {
    count = 10;
  } else if (variables.btnMedium.classList.contains("button_active")) {
    count = 26;
  } else if (variables.btnHard.classList.contains("button_active")) {
    count = 36;
  }
  console.log(`round: ${round / 2}`);
  while (randomIndices.length < round) {
    const randomIndex = Math.floor(Math.random() * count);
    if (!randomIndices.includes(randomIndex)) {
      randomIndices.push(randomIndex);
    }
  }
}

let timeouts = [];

function lightingRandomButton() {
  let buttons;
  if (variables.btnEasy.classList.contains("button_active")) {
    buttons = variables.buttonsNumber;
  } else if (variables.btnMedium.classList.contains("button_active")) {
    buttons = variables.buttonsLetter;
  } else if (variables.btnHard.classList.contains("button_active")) {
    buttons = [...variables.buttonsLetter, ...variables.buttonsNumber];
  }
  toggleButtonState(true);

  randomIndices.forEach((index, step) => {
    const timeoutData = setTimeout(() => {
      buttons[index].classList.add("light");
      console.log("text buttons;", buttons[index].textContent);
      const timeoutDataRemove = setTimeout(() => {
        buttons[index].classList.remove("light");
        if (step === randomIndices.length - 1) {
          toggleButtonState(false);
          if (isReapedUsed) {
            variables.btnRepeat.classList.remove("disable");
          } else {
            variables.btnRepeat.classList.add("disable");
          }
        }
      }, 600);
      timeouts.push(timeoutDataRemove);
    }, step * 600);
    timeouts.push(timeoutData);
  });
}

function clearAllTimeout() {
  timeouts.forEach((timeout) => clearTimeout(timeout));
  timeouts = [];
}

function updateUserInput(char) {
  userInput += char;
  variables.input.textContent = userInput;
  validUserInput();
}

// Physical keyboard
let isProcessingKey = false;
let currentKey = null;

function getAllowedKey() {
  if (variables.btnEasy.classList.contains("button_active")) {
    return variables.buttonsNumber.map((button) => button.textContent);
  } else if (variables.btnMedium.classList.contains("button_active")) {
    return variables.buttonsLetter.map((button) => button.textContent);
  } else if (variables.btnHard.classList.contains("button_active")) {
    return [
      ...variables.buttonsLetter.map((button) => button.textContent),
      ...variables.buttonsNumber.map((button) => button.textContent),
    ];
  }
  return [];
}

document.addEventListener("keydown", (event) => {
  if (isBlockedKeyboard) return;
  if (isProcessingKey) return;
  if (
    !variables.btnStart.classList.contains("hidden") ||
    userInput.length >= randomIndices.length
  ) {
    return;
  }

  isProcessingKey = true;
  event.stopPropagation();
  if (currentKey === event.code) {
    return;
  }
  currentKey = event.code;

  const buttonActive = document.querySelector(".light");
  if (buttonActive) return;
  const code = event.code;
  let char = "";
  if (code.startsWith("Key")) {
    char = code.slice(3);
  } else if (code.startsWith("Digit")) {
    char = code.slice(5);
  }

  const allowedKey = getAllowedKey();
  // console.log(allowedKey);
  if (!allowedKey.includes(char)) {
    isProcessingKey = false;
    return;
  }

  if (char) {
    updateUserInput(char);
    buttons.forEach((button) => {
      if (button.textContent === char) {
        button.classList.add("light");
      }
    });
  }
});

document.addEventListener("keyup", (event) => {
  if (currentKey === event.code) {
    currentKey = null;
  }
  event.stopPropagation();
  isProcessingKey = false;
  buttons.forEach((button) => {
    setTimeout(() => {
      button.classList.remove("light");
    }, 300);
  });
});

// Virtual keyboard
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (userInput.length < randomIndices.length && !isBlockedKeyboard) {
      updateUserInput(button.textContent.trim());
      button.classList.add('light')
      setTimeout(() => {
        button.classList.remove("light")
      }, 400)
    }
  });
});

let isReapedUsed = true;
let userSequence = [];
function validUserInput() {
  let buttonsArr;
  if (variables.btnEasy.classList.contains("button_active")) {
    buttonsArr = variables.buttonsNumber;
  } else if (variables.btnMedium.classList.contains("button_active")) {
    buttonsArr = variables.buttonsLetter;
  } else if (variables.btnHard.classList.contains("button_active")) {
    buttonsArr = [...variables.buttonsLetter, ...variables.buttonsNumber];
  }
  const correctSequence = randomIndices.map((index) =>
    buttonsArr[index].textContent.trim()
  );

  userSequence = userInput.split("").map((item) => item.trim());

  // console.log(`const correctSequence :${correctSequence} `);
  // console.log(`const user Sequence :${userSequence}`);

  for (let i = 0; i < userSequence.length; i += 1) {
    if (userSequence[i] !== correctSequence[i]) {
      if (isReapedUsed) {
        isReapedUsed = false;
        userInput = "";
        userSequence = [];
        variables.input.textContent = "";

        showMessage("You  have last chance! Press 'Repeat the sequence'");
      } else {
        resetToStartGame();
        showMessage("Game Over! Press 'Start'");
      }
      return;
    }
  }

  if (userSequence.length === correctSequence.length) {
    showMessage("You lucky! Press 'Close' to continue.");
    variables.btnRepeat.textContent = "Next";
    variables.btnRepeat.classList.remove("disable");
    isReapedUs = false;
  }
}

function clearInput() {
  userInput = "";
  userSequence = [];
  variables.input.textContent = "";
  validUserInput();
}

variables.btnRepeat.addEventListener("click", () => {
  if (!isReapedUsed) return;
  isReapedUsed = false;
  clearInput();
  lightingRandomButton();
});

let isReapedUs = false;
variables.btnRepeat.addEventListener("click", () => {
  if (variables.btnRepeat.textContent === "Next") {
    nextRound();
    variables.btnRepeat.textContent = "Repeat the sequence";
    variables.btnRepeat.classList.add("disable");
    isReapedUs = false;
    return;
  }

  if (isReapedUs) return;
  variables.btnRepeat.classList.add("disable");
  variables.input.textContent = "";
  isReapedUs = true;
  lightingRandomButton();
});

let roundScore = 1;
variables.spanCount.textContent = roundScore;

function nextRound() {
  if (roundScore >= 5) {
    showMessage("Congratulations! You've completed all rounds");
    randomIndices = [];
    clearAllTimeout();
    resetToStartGame();
    return;
  }
  round += 2;
  roundScore += 1;
  variables.spanCount.textContent = roundScore;
  variables.input.textContent = "";
  userInput = "";
  isReapedUsed = true;
  isReapedUs = false;
  randomIndices = [];
  randomButtons(round);
  clearAllTimeout();
  lightingRandomButton();
}

function resetGame() {
  round = 2;
  roundScore = 1;
  variables.spanCount.textContent = roundScore;
  variables.input.textContent = "";
  userInput = "";
  randomIndices.length = 0;
  toggleButtonState(false);
  isReapedUsed = true;
  isReapedUs = false;
  variables.btnRepeat.textContent = "Repeat the sequence";
}

function startGame() {
  isReapedUsed = true;
  isReapedUs = false;
  randomIndices = [];
  randomButtons(round);
  clearAllTimeout();
  lightingRandomButton();
  variables.btnRepeat.textContent = "Repeat the sequence";
}

function resetToStartGame() {
  variables.btnStart.classList.remove("hidden");
  [variables.menuText, variables.btnRepeat, variables.btnNewGame].forEach(
    (button) => {
      button.classList.add("hidden");
    }
  );

  [variables.btnHard, variables.btnMedium, variables.btnEasy].forEach(
    (button) => {
      button.classList.remove("disable");
      button.disabled = false;
    }
  );
  variables.btnRepeat.textContent = "Repeat the sequence";
  resetGame();
}

/* Functionality for POPUP */
/* Create popup */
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
/* Functionality for POPUP */

/* buttons for change level */

variables.btnMedium.addEventListener("click", () => {
  variables.btnEasy.classList.remove("button_active");
  variables.btnEasy.classList.add("tabs");
  variables.btnMedium.classList.add("button_active");
  variables.btnMedium.classList.remove("tabs");
  variables.btnHard.classList.remove("button_active");
  variables.btnHard.classList.add("tabs");

  variables.keyboardLetter.classList.remove("hidden");
  variables.keyboardNumber.classList.add("hidden");
});

variables.btnEasy.addEventListener("click", () => {
  variables.btnEasy.classList.add("button_active");
  variables.btnEasy.classList.remove("tabs");
  variables.btnMedium.classList.remove("button_active");
  variables.btnMedium.classList.add("tabs");
  variables.btnHard.classList.remove("button_active");
  variables.btnHard.classList.add("tabs");

  variables.keyboardLetter.classList.add("hidden");
  variables.keyboardNumber.classList.remove("hidden");
});

variables.btnHard.addEventListener("click", () => {
  variables.btnEasy.classList.remove("button_active");
  variables.btnEasy.classList.add("tabs");
  variables.btnMedium.classList.remove("button_active");
  variables.btnMedium.classList.add("tabs");
  variables.btnHard.classList.add("button_active");
  variables.btnHard.classList.remove("tabs");

  variables.keyboardLetter.classList.remove("hidden");
  variables.keyboardNumber.classList.remove("hidden");
});

/* Functionality for button Start game */
variables.btnStart.addEventListener("click", () => {
  variables.btnStart.classList.add("hidden");

  [variables.menuText, variables.btnRepeat, variables.btnNewGame].forEach(
    (button) => {
      button.classList.remove("hidden");
    }
  );

  [variables.btnHard, variables.btnMedium, variables.btnEasy].forEach(
    (button) => {
      button.classList.add("disable");
      button.disabled = true;
    }
  );
  startGame();
});
/* Functionality for button Start game */

/* Functionality for button next game */
variables.btnNewGame.addEventListener("click", () => {
  variables.btnStart.classList.remove("hidden");

  [variables.menuText, variables.btnRepeat, variables.btnNewGame].forEach(
    (button) => {
      button.classList.add("hidden");
    }
  );

  [variables.btnHard, variables.btnMedium, variables.btnEasy].forEach(
    (button) => {
      button.classList.remove("disable");
      button.disabled = false;
    }
  );

  variables.input.textContent = "";
  newGame();
  resetGame();
});
/* Functionality for button next game */

function newGame() {
  isReapedUs = false;
  isReapedUsed = true;
  variables.btnRepeat.classList.remove("disable");
  variables.input.textContent = "";
  userInput = "";
  randomIndices.length = 0;
  variables.btnRepeat.textContent = "Repeat the sequence";
}
