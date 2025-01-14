import * as variables from "./variables.js";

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

const randomIndices = [];

function randomButtons(round) {
  let count;
  if (variables.btnEasy.classList.contains("button_active")) {
    count = 10;
    console.log(` 10 count  ${count}`)
  } else if (variables.btnMedium.classList.contains("button_active")) {
    count = 26;
    console.log(` 26 count  ${count}`)
  } else if (variables.btnHard.classList.contains("button_active")) {
    count = 36;

    console.log(` 36 count  ${count}`)
  }
  console.log(`count in function randomButtons( count) ${count}`);
  console.log(`count in function while randomButtons(round) ${round}`);
  while (randomIndices.length < round) {
    const randomIndex = Math.floor(Math.random() * count);
    if (!randomIndices.includes(randomIndex)) {
      randomIndices.push(randomIndex);
    }
  }
}
// randomButtons(round)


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
    setTimeout(() => {
      buttons[index].classList.add("light");
      console.log(buttons[index].textContent);
      setTimeout(() => {
        buttons[index].classList.remove("light");
        if (step === randomIndices.length - 1) {
          toggleButtonState(false);
        }
      }, 500);
    }, step * 500);
  });
}


function updateUserInput(char) {
  userInput += char;
  variables.input.textContent = userInput;
  validUserInput();
}

// Physical keyboard
// let isKeyPress = false;

document.addEventListener("keydown", (event) => {
  // (isKeyPress || isBlockedKeyboard)
  if (isBlockedKeyboard) return;
  if (
    !variables.btnStart.classList.contains("hidden") ||
    userInput.length >= randomIndices.length
  ) {
    return;
  }
  // isKeyPress = true;

  const code = event.code;
  console.log(code);
  let char = "";
  if (code.startsWith("Key")) {
    char = code.slice(3);
  } else if (code.startsWith("Digit")) {
    char = code.slice(5);
  }
      if (char) {
        // isKeyPress = true;
        // variables.input.textContent += char;
        updateUserInput(char);
      }
});

document.addEventListener("keyup", (event) => {
  // isKeyPress = false;
});

// Virtual keyboard
buttons.forEach((button) => {
  button.addEventListener("click", () => {
      //  (lengthUserInput < lengthInput)
    if (userInput.length < randomIndices.length && !isBlockedKeyboard) {
      updateUserInput(button.textContent.trim());

      // console.log(`userInput v : ${updateUserInput(button.textContent)}`);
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

  if (isReapedUsed) {
    isReapedUsed = false;
    console.log(`delete : ${userInput }`)
    userSequence.pop()
    console.log(`delete 1: ${userSequence }`)
  }

   userSequence = userInput.split("").map((item) => item.trim());

  console.log(`const correctSequence :${correctSequence} `);
  console.log(`const user Sequence :${userSequence}`);

  for (let i = 0; i < userSequence.length; i += 1) {
    if (userSequence[i] !== correctSequence[i]) {
      // console.log(`userSequence ${i}:${userSequence[i]}`);
      // console.log(`correctSequence ${i}:${correctSequence[i]} `);
      if (isReapedUsed) {
        isReapedUsed = false;
         console.log(`delete 3 : ${userSequence }`)
        showMessage("you  have last chance");
        userSequence.pop()
        console.log(`delete 4: ${userSequence}`)
        lightingRandomButton();
      } else {
        startGame();
        showMessage("you lues, game over");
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

let roundScore = 1;
variables.spanCount.textContent = roundScore;
function nextRound() {
  round += 2;
  roundScore += 1;
  variables.spanCount.textContent = roundScore;
  variables.input.textContent = "";
  userInput = "";
  randomIndices.length = 0;
  if (roundScore > 5) {
    showMessage("Congratulations! You've completed all rounds")
    resetToStartGame()
    return
  }
  randomButtons(round);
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
  // randomButtons(round);
  // lightingRandomButton();
}

function startGame() {
   randomButtons(round);
   lightingRandomButton();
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
  resetGame()
}

const repeatGame = document.querySelector(".button_repeat");
repeatGame.addEventListener("click", () => {
  if (!isReapedUsed) return;
  isReapedUsed = false;
  lightingRandomButton();
});

// Create popup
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

// buttons for change level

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
  repeatNewGame();
  resetGame()
});

let isReapedUs = false;

variables.btnRepeat.addEventListener("click", () => {
  if (variables.btnRepeat.textContent === "Next") {
    nextRound();
    variables.btnRepeat.textContent = "Repeat the sequence";
    variables.btnRepeat.classList.remove("disable");
    isReapedUs = false;
    return;
  }

  if (isReapedUs) return;
  variables.btnRepeat.classList.add("disable");
  variables.input.textContent = variables.input.textContent.slice(0, -1);
  isReapedUs = true;
  lightingRandomButton();
});

function repeatNewGame() {
  isReapedUs = false;
  variables.btnRepeat.classList.remove("disable");
  variables.input.textContent = "";
  userInput = "";
  randomIndices.length = 0;
}
