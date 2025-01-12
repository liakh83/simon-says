import { count } from "./lighting.js";
import { changeCount } from "./lighting.js";
import { lightingRandomButton } from "./lighting.js";

import * as variables from "./variables.js";

variables.btnMedium.addEventListener("click", () => {
  
  variables.btnEasy.classList.remove("button_active");
  variables.btnEasy.classList.add("tabs");
  variables.btnMedium.classList.add("button_active");
  variables.btnMedium.classList.remove("tabs");
  variables.btnHard.classList.remove("button_active");
  variables.btnHard.classList.add("tabs");

  variables.keyboardLetter.classList.remove("hidden");
  variables.keyboardNumber.classList.add("hidden");
  changeCount();
  console.log(`Current btnMedium: ${count}`);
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
  changeCount();
  console.log(`Current btnEas: ${count}`);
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

  changeCount();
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

  lightingRandomButton();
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
});

let isReapedUsed = false;

variables.btnRepeat.addEventListener("click", () => {
  if (isReapedUsed) return;
  variables.btnRepeat.classList.add("disable");
  isReapedUsed = true;
  lightingRandomButton();
});

function repeatNewGame() {
  isReapedUsed = false;
  variables.btnRepeat.classList.remove("disable");
}
