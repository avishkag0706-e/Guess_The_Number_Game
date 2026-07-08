const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");

const attempts = document.getElementById("attempts");
const previous = document.getElementById("previous");

const message = document.getElementById("random");
const playAgain = document.getElementById("playAgain");

let attemptCount = 0;
let previousGuesses = [];


let randomNumber = Math.floor(Math.random() *100) +1;
console.log(randomNumber);



guessBtn.addEventListener("click", function () {
    const userGuess = Number(guessInput.value);

     if (userGuess < 1 || userGuess > 100) {
        message.textContent = "Please enter a number between 1 and 100.";
        return;
    }

    attemptCount++;
    attempts.textContent = attemptCount;
    previousGuesses.push(userGuess);
    previous.textContent = previousGuesses

    console.log( userGuess);

     if (userGuess === randomNumber) {
        message.textContent = " Correct! You guessed the number.";

    } else if (userGuess < randomNumber) {
        message.textContent = " Too Low! Try again.";

    } else {
        message.textContent = "Too High! Try again.";
    }

});

playAgain.addEventListener("click", function () {

    randomNumber = Math.floor(Math.random() * 100) + 1;
    console.log(randomNumber);

    attemptCount = 0;
    attempts.textContent = attemptCount;

    previousGuesses = [];
    previous.textContent = "None";

    guessInput.value = "";

    message.textContent = "Start Guessing!";
});
