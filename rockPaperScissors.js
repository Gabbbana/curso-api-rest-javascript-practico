const getUserChoice = (userInput) => {
  if (typeof userInput !== 'string') {
    console.log('Please provide a valid option: rock, paper, scissors, or bomb.');
    return undefined;
  }

  const normalizedInput = userInput.toLowerCase();

  if (['rock', 'paper', 'scissors', 'bomb'].includes(normalizedInput)) {
    return normalizedInput;
  }

  console.log('Please provide a valid option: rock, paper, scissors, or bomb.');
  return undefined;
};

const getComputerChoice = () => {
  const randomNumber = Math.floor(Math.random() * 3);

  switch (randomNumber) {
    case 0:
      return 'rock';
    case 1:
      return 'paper';
    default:
      return 'scissors';
  }
};

const determineWinner = (userChoice, computerChoice) => {
  if (userChoice === 'bomb') {
    return 'You used the bomb! You win by default!';
  }

  if (userChoice === computerChoice) {
    return "It's a tie!";
  }

  if (userChoice === 'rock') {
    if (computerChoice === 'paper') {
      return 'Computer wins! Paper covers rock.';
    }

    return 'You win! Rock crushes scissors.';
  }

  if (userChoice === 'paper') {
    if (computerChoice === 'scissors') {
      return 'Computer wins! Scissors cut paper.';
    }

    return 'You win! Paper covers rock.';
  }

  if (userChoice === 'scissors') {
    if (computerChoice === 'rock') {
      return 'Computer wins! Rock crushes scissors.';
    }

    return 'You win! Scissors cut paper.';
  }

  return 'Invalid game state. Please try again.';
};

const playGame = () => {
  const userChoice = getUserChoice('rock');
  if (!userChoice) {
    return;
  }

  const computerChoice = getComputerChoice();

  console.log(`You chose: ${userChoice}`);
  console.log(`The computer chose: ${computerChoice}`);
  console.log(determineWinner(userChoice, computerChoice));
};

playGame();
