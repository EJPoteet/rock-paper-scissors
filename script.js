//Create variables that track score
let humanScore = 0;
let computerScore = 0;

//Ask user for input, rock, paper, or scissor
function getHumanChoice () {
    let humanChoice = prompt('Enter Rock, Paper, or Scissors', '');
    return humanChoice;
}

//Generate a selection for the opposing bot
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
//Compare selections
function playRound (humanChoice, computerChoice) {
    if (humanChoice.toLowerCase() === 'rock') {
        if (computerChoice === 'Rock') {
            console.log('Tie! Both players selected Rock');
        } else if (computerChoice === 'Paper') {
            console.log('Computer Wins! Player selected Rock and Computer selected Paper');
            computerScore++;
        } else if (computerChoice === 'Scissors') {
            console.log('Player wins! Player selected Rock and Computer selected Scissors');
            humanScore++
        }
    } else if (humanChoice.toLowerCase() === 'paper') {
        if (computerChoice === 'Rock') {
            console.log('Player wins! Player selected Paper and Computer selected Rock');
            humanScore++
        } else if (computerChoice === 'Paper') {
            console.log('Tie! Both players selected Paper');
        } else if (computerChoice === 'Scissors') {
            console.log('Computer Wins! Player selected Paper and Computer selected Scissors');
            computerScore++;
        }
    } else if (humanChoice.toLowerCase() === 'scissors') {
        if (computerChoice === 'Rock') {
            console.log('Computer Wins! Player selected Scissors and Computer selected Rock');
            computerScore++;
        } else if (computerChoice === 'Paper') {
            console.log('Player wins! Player selected Scissors and Computer selected Paper');
            humanScore++
        } else if (computerChoice === 'Scissors') {
            console.log('Tie! Both players selected Scissors');
        }
    } else {
        console.log('What are we even doing here?')
    }
}

function playGame() {
    for (i = 0; i < 5; i++) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    }
}

playGame();