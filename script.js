let humanScore = 0;
let computerScore = 0;
function getComputerChoice() {
  return Math.round(Math.random() * 2);
}

let userInput = prompt("What's your choice?");

function getHumanChoice(input) {
  return userInput;
}

function playRound(humanChoice, computerChoice = "rock") {
  validatedHumanChoice = humanChoice.trim().toLowerCase();
}
