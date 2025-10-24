const humanScore = document.querySelector(".human-score > .score-number");
const computerScore = document.querySelector(".computer-score > .score-number");
const message = document.querySelector(".message");

const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissor = document.querySelector("#scissor");

//signal to determine choice of user to later compare with computer
rock.value = 0;
paper.value = 1;
scissor.value = 2;

let computerChoice = function () {
  return Math.floor(Math.random() * 3);
};
