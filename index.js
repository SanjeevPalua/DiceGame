let randomNumber1 = Math.floor(Math.random() * 6) + 1;
let randomNumber2 = Math.floor(Math.random() * 6) + 1;
let img1 = document.querySelector(".img1");
let img2 = document.querySelector(".img2");
let title = document.querySelector("h1");

img1.setAttribute("src", `./images/dice${randomNumber1}.png`);

img2.setAttribute("src", `./images/dice${randomNumber2}.png`);

if (randomNumber1 > randomNumber2) {
  title.innerHTML = "🚩 Player 1 Wins!";
} else if (randomNumber2 > randomNumber1) {
  title.innerHTML = "Player 2 Wins! 🚩";
} else {
  title.innerHTML = "Draw!";
}