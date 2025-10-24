const humanScoreHolder = document.querySelector(".human-score > .score-number");
const computerScoreHolder = document.querySelector(
  ".computer-score > .score-number"
);
const message = document.querySelector(".message");

function getComputerChoice() {
  return Math.floor(Math.random() * 3);
}

function stopGame() {
  if (hScore < cScore) {
    message.textContent = `Oh no! You lose! ${hScore} to ${cScore}`;
  } else if (hScore > cScore) {
    message.textContent = `Congratulations! You win! ${hScore} to ${cScore}`;
  } else {
    message.textContent = `Sheesh! It's a draw! ${hScore} to ${cScore}`;
  }

  choices.forEach((img) => img.removeEventListener("click", playRound));
}
let round = 1;
let hScore = 0;
let cScore = 0;
let maxRound = 10;
function updateScore() {
  computerScoreHolder.textContent = cScore;
  humanScoreHolder.textContent = hScore;
}

function playRound(event) {
  let humanChoice = Number(event.target.getAttribute("data-value"));
  let computerChoice = getComputerChoice();

  if (humanChoice == 0 && computerChoice == 0) {
    message.textContent =
      "Round " + round + " of " + maxRound + " | It's a draw!";
    updateScore();
  } else if (humanChoice == 0 && computerChoice == 1) {
    message.textContent =
      "Round " + round + " of " + maxRound + " | You lose! Paper beats Rock!";
    cScore++;
    updateScore();
  } else if (humanChoice == 0 && computerChoice == 2) {
    message.textContent =
      "Round " + round + " of " + maxRound + " | You win! Rock beats Scissor!";
    hScore++;
    updateScore();
  } else if (humanChoice == 1 && computerChoice == 0) {
    message.textContent =
      "Round " + round + " of " + maxRound + " | You win! Paper beats Rock!";
    hScore++;
    updateScore();
  } else if (humanChoice == 1 && computerChoice == 1) {
    message.textContent =
      "Round " + round + " of " + maxRound + " | It's a draw!";
    updateScore();
  } else if (humanChoice == 1 && computerChoice == 2) {
    message.textContent =
      "Round " + round + " | You lose! Scissor beats Paper!";
    cScore++;
    updateScore();
  } else if (humanChoice == 2 && computerChoice == 0) {
    message.textContent =
      "Round " + round + " | You lose! Rock beats Scissors!";
    cScore++;
    updateScore();
  } else if (humanChoice == 2 && computerChoice == 1) {
    message.textContent = "Round " + round + " | You win! Scissor beats Paper";
    hScore++;
    updateScore();
  } else if (humanChoice == 2 && computerChoice == 2) {
    message.textContent = "Round " + round + " | It's a draw!";
    updateScore();
  }

  if (round === maxRound) {
    message.textContent = "Max round reached";
    stopGame();
  } else {
    round++;
  }
}

const choices = document.querySelectorAll(".choice");

function playGame() {
  choices.forEach((img) => {
    img.addEventListener("click", playRound);
  });
}

playGame();
