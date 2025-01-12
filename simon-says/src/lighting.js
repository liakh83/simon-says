import { btnEasy } from "./variables.js";
import { btnMedium } from "./variables.js";
import { btnHard } from "./variables.js";
import { buttonsNumber } from "./variables.js";
import { buttonsLetter } from "./variables.js";
import { btnStart } from "./variables.js";
import { input } from "./variables.js";
console.log(buttonsLetter[2], buttonsNumber[3])
// const buttons = Array.from(container.querySelectorAll(".keyboard__button"));
export let count = 0;
//  buttons.length;
console.log(count);
let round = 2;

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

const randomIndices = [];
function randomButtons(round, count) {
  while (randomIndices.length < round) {
    const randomIndex = Math.floor(Math.random() * count);
     if (!randomIndices.includes(randomIndex)) {
    randomIndices.push(randomIndex);
     }
  }
}
console.log({randomIndices})
randomButtons(round, count);




export function lightingRandomButton() {
  let buttons;
  if (btnEasy.classList.contains("button_active")) {
   buttons = buttonsNumber;
  } else if (btnMedium.classList.contains("button_active")) {
    buttons = buttonsLetter;
  } else if (btnHard.classList.contains("button_active")) {
    buttons = [ ...buttonsLetter, ...buttonsNumber];
  }
  const l = randomIndices.length;
  console.log( buttons)
  randomIndices.forEach((index, l) => {
    setTimeout(() => {
      buttons[index].classList.add("light");
      setTimeout(() => {
        buttons[index].classList.remove("light");
        console.log(index , l)
      }, 500);
    }, l * 500);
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
