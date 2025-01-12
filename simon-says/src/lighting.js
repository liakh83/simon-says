

  import { buttons } from "./variables.js";

  import { btnStart } from "./variables.js";
  import { input } from "./variables.js";

  // const buttons = Array.from(container.querySelectorAll(".keyboard__button"));
  // const count = buttons.length;

  const randomIndices = [];
  function randomButtons(count) {
    for (let i = 0; i < 2; i += 1) {
    const randomIndex = Math.floor(Math.random() * count);
    if (!randomIndices.includes(randomIndex)) {
      randomIndices.push(randomIndex);
    }
  }
}

randomButtons(10);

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
