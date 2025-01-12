import { btnEasy } from "./variables.js";
import { btnMedium } from "./variables.js";
import { btnHard } from "./variables.js";
import { buttons } from "./variables.js";

import { btnStart } from "./variables.js";
import { input } from "./variables.js";

// const buttons = Array.from(container.querySelectorAll(".keyboard__button"));
export let count = 0;
//  buttons.length;
console.log(count);
const randomIndices = [];
let round = 4;

export function changeCount() {
  if (btnEasy.classList.contains("button_active")) {
    count = 10;
  } else if (btnMedium.classList.contains("button_active")) {
    count = 26;
  } else if (btnHard.classList.contains("button_active")) {
    count = 36;
  }
  return count;
};
changeCount();

console.log(count);
function randomButtons(round, count) {
  while (randomIndices.length < round) {
    const randomIndex = Math.floor(Math.random() * count);
     if (!randomIndices.includes(randomIndex)) {
    randomIndices.push(randomIndex);
     }
  }
}

randomButtons(round, count);
// console.log(randomButtons(round, count))
// console.log(randomIndices)
export function lightingRandomButton(container) {
  randomIndices.forEach((index, count) => {
    setTimeout(() => {
      buttons[index].classList.add("light");
      setTimeout(() => {
        buttons[index].classList.remove("light");
      }, 500);
    }, count * 500);
  });
}

document.addEventListener("keydown", (event) => {
  if (!btnStart.classList.contains("hidden")) return;
  const code = event.code;
  console.log(code);
  if (code.startsWith("Key") || code.startsWith("Digit")) {
    const char = code.startsWith("Key") ? code.slice(3) : code.slice(5);
    input.textContent += char;
  }
});
