// suppose 1 is rock
// 2 is papers
// 3 is scissors

let humanScore = 0;
let computerScore = 0;

let getHumanChoice = function () {
  let humanChoice = prompt("What's your choice? ").trim().toLowerCase();
  return humanChoice;
};

let getComputerChoice = function () {
  let computerChoice = Math.ceil(Math.random() * 3);
  return computerChoice;
};

function playRound(getComputerChoice, getHumanChoice) {
  let round = 1;

  if (getComputerChoice === 1 && getHumanChoice === "rock") {
    console.log("Round " + round);
    console.log("It's a Draw!");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
    round++;
  } else if (getComputerChoice === 1 && getHumanChoice === "paper") {
    humanScore++;
    console.log("Round " + round);
    console.log("You win! Paper beats rock");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
    round++;
  } else if (getComputerChoice === 1 && getHumanChoice === "scissors") {
    computerScore++;
    console.log("Round " + round);
    console.log("You lose! Rock beats Scissors");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
    round++;
  } else if (getComputerChoice === 2 && getHumanChoice === "rock") {
    computerScore++;
    console.log("Round " + round);
    console.log("You lose! Paper beats rock");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
    round++;
  } else if (getComputerChoice === 2 && getHumanChoice === "paper") {
    console.log("Round " + round);
    console.log("It's a Draw!");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
    round++;
  } else if (getComputerChoice === 2 && getHumanChoice === "scissors") {
    humanScore++;
    console.log("Round " + round);
    console.log("You win! Scissor beats paper");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
    round++;
  } else if (getComputerChoice === 3 && getHumanChoice === "rock") {
    humanScore++;
    console.log("Round " + round);
    console.log("You win! Rock beats scissors!");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
    round++;
  } else if (getComputerChoice === 3 && getHumanChoice === "paper") {
    computerScore++;
    console.log("Round " + round);
    console.log("You lose! Scissors beats Paper");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
    round++;
  } else if (getComputerChoice === 3 && getHumanChoice === "scissors") {
    console.log("Round " + round);
    console.log("It's a Draw!");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
    round++;
  }
}

playRound(getComputerChoice(), getHumanChoice());
