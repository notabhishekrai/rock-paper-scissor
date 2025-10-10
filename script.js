// suppose 1 is rock
// 2 is papers
// 3 is scissors

let round = 1;

let humanScore = 0;
let computerScore = 0;

function getHumanChoice() {
  let humanChoice = prompt("What's your choice? ").trim().toLowerCase();
  return humanChoice;
}

function getComputerChoice() {
  let computerChoice = Math.ceil(Math.random() * 3);
  return computerChoice;
}

function playRound() {
  let computerChoice = getComputerChoice();
  let humanChoice = getHumanChoice();

  if (computerChoice === 1 && humanChoice === "rock") {
    console.log("Round " + round);
    console.log("It's a Draw!");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
  } else if (computerChoice === 1 && humanChoice === "paper") {
    humanScore++;
    console.log("Round " + round);
    console.log("You win! Paper beats rock");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
  } else if (computerChoice === 1 && humanChoice === "scissors") {
    computerScore++;
    console.log("Round " + round);
    console.log("You lose! Rock beats Scissors");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
  } else if (computerChoice === 2 && humanChoice === "rock") {
    computerScore++;
    console.log("Round " + round);
    console.log("You lose! Paper beats rock");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
  } else if (computerChoice === 2 && humanChoice === "paper") {
    console.log("Round " + round);
    console.log("It's a Draw!");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
  } else if (computerChoice === 2 && humanChoice === "scissors") {
    humanScore++;
    console.log("Round " + round);
    console.log("You win! Scissor beats paper");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
  } else if (computerChoice === 3 && humanChoice === "rock") {
    humanScore++;
    console.log("Round " + round);
    console.log("You win! Rock beats scissors!");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
  } else if (computerChoice === 3 && humanChoice === "paper") {
    computerScore++;
    console.log("Round " + round);
    console.log("You lose! Scissors beats Paper");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
  } else if (computerChoice === 3 && humanChoice === "scissors") {
    console.log("Round " + round);
    console.log("It's a Draw!");
    console.log("Player Score " + humanScore);
    console.log("Computer Score " + computerScore);
  } else {
    console.log("Enter valid input");
  }
}

function playGame() {
  playRound();
  round++;
  playRound();
  round++;
  playRound();
  round++;
  playRound();
  round++;
  playRound();
  if (humanScore > computerScore) {
    console.log("=================================");
    console.log("YOU WIN THE GAME");
    console.log(
      "Final Score | You: " + humanScore + " || Computer: " + computerScore
    );
    console.log("=================================");
  } else if (humanScore === computerScore) {
    console.log("=================================");
    console.log("DRAW");
    console.log(
      "Final Score | You: " + humanScore + " || Computer: " + computerScore
    );
    console.log("=================================");
  } else {
    console.log("=================================");
    console.log("YOU LOSE THE GAME");
    console.log(
      "Final Score | You: " + humanScore + " || Computer: " + computerScore
    );
    console.log("=================================");
  }
}

playGame();
