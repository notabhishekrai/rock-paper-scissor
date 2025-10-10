function getComputerChoice() {
  return Math.round(Math.random() * 2);
}

let userInput = prompt("What's your choice?");

function getHumanChoice(input) {
  return userInput;
}
