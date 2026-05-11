//Create variables that track score
let humanScore = 0;
let computerScore = 0;
const scoreDisplay = document.createElement('p')
const resultDisplay = document.createElement('div');
const restartButton = document.createElement('button')
restartButton.innerText = 'Play again?';
const gameContainer = document.querySelector('#gameContainer');
const rockButton = document.querySelector('#rockButton');
const paperButton = document.querySelector('#paperButton');
const scissorsButton = document.querySelector('#scissorsButton');

const checkScore = () => {
    scoreDisplay.innerText = `Player Score: ${humanScore} Computer Score: ${computerScore}`;
    gameContainer.insertBefore(scoreDisplay, rockButton);

    if (humanScore >= 5) {
        playerVictory();

    } else if (computerScore >= 5) {
        computerVictory();
    }
}

function removeButtons() {
    rockButton.remove();
    paperButton.remove();
    scissorsButton.remove();
}

function playerVictory() {
    resultDisplay.innerText = 'Player wins the game!';
    removeButtons();
    gameContainer.insertBefore(restartButton, resultDisplay);
}

function computerVictory() {
    resultDisplay.innerText = 'Computer wins the game!'
    removeButtons();
    gameContainer.insertBefore(restartButton, resultDisplay);
}

function tieRound(humanChoice) {
    resultDisplay.innerText = `Tie round! Both players selected ${humanChoice}`;
    gameContainer.appendChild(resultDisplay);
}

function playerWonRound(humanChoice, computerChoice) {
    resultDisplay.innerText = `Player wins this round! Player selected ${humanChoice} and Computer selected ${computerChoice}`;
    gameContainer.appendChild(resultDisplay);
    humanScore++;
    checkScore();
}

function computerWonRound(humanChoice, computerChoice) {
    resultDisplay.innerText = `Computer wins this round! Player selected ${humanChoice} and Computer selected ${computerChoice}`;
    gameContainer.appendChild(resultDisplay);
    computerScore++;
    checkScore();
}

function restartGame() {
    humanScore = 0;
    computerScore = 0;
    restartButton.remove();
    resultDisplay.remove();
    scoreDisplay.remove();
    gameContainer.append(rockButton, ' ', paperButton, ' ', scissorsButton);
}

function getComputerChoice () {
    let randomizer = Math.floor(Math.random() * 3) + 1
    let computerChoice = '';
    
    switch (randomizer) {
        case 1:
            computerChoice = 'Rock';
            break;
        case 2:
            computerChoice = 'Paper';
            break;
        case 3:
            computerChoice = 'Scissors';
            break;
    }

    return computerChoice
}

function playRound (humanChoice, computerChoice) {
    if (humanChoice === 'Rock') {
        if (computerChoice === 'Rock') {
            tieRound(humanChoice);
        } else if (computerChoice === 'Paper') {
            computerWonRound(humanChoice, computerChoice);
        } else if (computerChoice === 'Scissors') {
            playerWonRound(humanChoice, computerChoice);
        }
    } else if (humanChoice === 'Paper') {
        if (computerChoice === 'Rock') {
            playerWonRound(humanChoice, computerChoice);
        } else if (computerChoice === 'Paper') {
            tieRound(humanChoice);
        } else if (computerChoice === 'Scissors') {
            computerWonRound(humanChoice, computerChoice);
        }
    } else if (humanChoice === 'Scissors') {
        if (computerChoice === 'Rock') {
            computerWonRound(humanChoice, computerChoice);
        } else if (computerChoice === 'Paper') {
            playerWonRound(humanChoice, computerChoice);
        } else if (computerChoice === 'Scissors') {
            tieRound(humanChoice);
        }
    } else {
        resultDisplay.innerText = 'What are we even doing here?';
        gameContainer.appendChild(resultDisplay);
    }
}

rockButton.addEventListener('click', () => {
    playRound('Rock', getComputerChoice());
})
paperButton.addEventListener('click', () => {
    playRound('Paper', getComputerChoice());
})
scissorsButton.addEventListener('click', () => {
    playRound('Scissors', getComputerChoice());
})
restartButton.addEventListener('click', () => {
    restartGame();
})