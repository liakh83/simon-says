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

const btnEasy = document.createElement("button");
btnEasy.textContent = "Easy";
btnEasy.classList.add("button", "button-easy");

const btnMedium = document.createElement("button");
btnMedium.textContent = "Medium";
btnMedium.classList.add("button", "button-medium");

const btnHard = document.createElement("button");
btnHard.textContent = "Hard";
btnHard.classList.add("button", "button-hard");

menuButton.append(btnEasy, btnMedium, btnHard);

const menuText = document.createElement("div");
menuText.classList.add("menu__text");

const spanRound = document.createElement("span");
spanRound.classList.add("text", "round");
spanRound.textContent = "Round:";

const spanCount = document.createElement("span");
spanCount.classList.add("text", "count");
spanCount.textContent = "1 / 5";

menuText.append(spanRound, spanCount);

menu.append(menuButton, menuText);
header.append(menu);

const main = document.createElement("div");
main.classList.add("main");

const label = document.createElement("label");
label.setAttribute("for", "main-input");

const input = document.createElement("input");
input.classList.add("input");
input.id = "main-input";
input.type = "text";

label.append(input);

const keyboard = document.createElement("div");
keyboard.classList.add("keyboard");

main.append(label, keyboard);

const keyboardNumber = document.createElement("div");
keyboardNumber.classList.add("keyboard-number");

for (let i = 0; i < 10; i += 1) {
  const btnNumber = document.createElement("div");
  btnNumber.classList.add("keyboard__button", "button");
  btnNumber.textContent = i;
  keyboardNumber.append(btnNumber);
}

const keyboardLetter = document.createElement("div");
keyboardLetter.classList.add("keyboard-letter");

const letters = "QWERTYUIOPASDFGHJKLZXCVBNM".split("");
console.log(letters);
letters.forEach((letter) => {
  const btnLetter = document.createElement("button");
  btnLetter.classList.add("keyboard__button", "button");
  console.log(letter);
  btnLetter.textContent = letter;
  keyboardLetter.append(btnLetter);
});

keyboard.append(keyboardNumber, keyboardLetter);

const footer = document.createElement("div");
footer.classList.add("footer");

const btnNweGame = document.createElement("button");
btnNweGame.classList.add("button", "button_new-game");
btnNweGame.textContent = 'New game';

const btnStart = document.createElement('button');
btnStart.classList.add('button', 'button_start')
btnStart.textContent = 'Start';

const btnRepeat = document.createElement('button');
btnRepeat.classList.add('button', 'button_repeat')
btnRepeat.textContent = 'Repeat';

footer.append(btnNweGame, btnStart, btnRepeat);

pageContent.append(header, main, footer);
page.append(pageContent);
document.body.append(page);
