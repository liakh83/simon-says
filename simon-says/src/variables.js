const page = document.createElement("div");
page.classList.add("page");

const pageContent = document.createElement("div");
pageContent.classList.add("page-content");

const header = document.createElement("div");
header.classList.add("header");

const menu = document.createElement("div");
menu.classList.add("menu");

const menuButton = document.createElement("div");
menuButton.classList.add("menu__button");
// Menu Buttons
export const btnEasy = document.createElement("button");
btnEasy.textContent = "Easy";
btnEasy.classList.add("button", "button-easy", "button_active");

export const btnMedium = document.createElement("button");
btnMedium.textContent = "Medium";
btnMedium.classList.add("button", "button-medium", "tabs");

export const btnHard = document.createElement("button");
btnHard.textContent = "Hard";
btnHard.classList.add("button", "button-hard", "tabs");

menuButton.append(btnEasy, btnMedium, btnHard);

export const menuText = document.createElement("div");
menuText.classList.add("menu__text", "hidden");

const spanRound = document.createElement("span");
spanRound.classList.add("text", "round");
spanRound.textContent = "Round:";
// Current score round
const spanCount = document.createElement("span");
spanCount.classList.add("text", "count");
spanCount.textContent = "1 / 5";

menuText.append(spanRound, spanCount);

menu.append(menuButton, menuText);
header.append(menu);

const main = document.createElement("div");
main.classList.add("main");

export const input = document.createElement("div");
input.classList.add("input");
input.textContent = "";

const keyboard = document.createElement("div");
keyboard.classList.add("keyboard");

main.append(input, keyboard);

export const keyboardNumber = document.createElement("div");
keyboardNumber.classList.add("keyboard-number");

export const buttonsNumber = [];
for (let i = 0; i < 10; i += 1) {
  const btnNumber = document.createElement("div");
  btnNumber.classList.add("keyboard__button", "button", "tabs");
  btnNumber.textContent = i;
  keyboardNumber.append(btnNumber);
  buttonsNumber.push(btnNumber);
  // btnNumber.addEventListener("click", () => {
    // if (!btnStart.classList.contains('hidden')) return;
    // input.textContent += i;
  // });
}
console.log(keyboardNumber)

export const keyboardLetter = document.createElement("div");
keyboardLetter.classList.add("keyboard-letter", "hidden");
export const buttonsLetter = [];
const letters = "QWERTYUIOPASDFGHJKLZXCVBNM".split("");
letters.forEach((letter) => {
  const btnLetter = document.createElement("button");
  btnLetter.classList.add("keyboard__button", "button", "tabs");
  btnLetter.textContent = letter;
  keyboardLetter.append(btnLetter);
  buttonsLetter.push(btnLetter);
  // btnLetter.addEventListener("click", () => {
    // if (!btnStart.classList.contains('hidden')) return;
    // input.textContent += letter;
  // });
});
console.log(keyboardLetter)
keyboard.append(keyboardNumber, keyboardLetter);

const footer = document.createElement("div");
footer.classList.add("footer");

export const btnStart = document.createElement("button");
btnStart.classList.add("button", "button_start", "tabs");
btnStart.textContent = "Start";

const footerBtn = document.createElement("div");
footerBtn.classList.add("footer-btn");

export const btnNewGame = document.createElement("button");
btnNewGame.classList.add("button", "button_new-game", "tabs", 'hidden');
btnNewGame.textContent = "New game";

export const btnRepeat = document.createElement("button");
btnRepeat.classList.add("button", "button_repeat", "tabs", 'hidden');
btnRepeat.textContent = "Repeat the sequence";

footerBtn.append(btnNewGame, btnRepeat);

footer.append(btnStart, footerBtn);

pageContent.append(header, main, footer);
page.append(pageContent);
document.body.append(page);
