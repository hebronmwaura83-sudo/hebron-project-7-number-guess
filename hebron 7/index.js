let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    let userGuess = Number(document.getElementById("guessInput").value);
    let message = document.getElementById("message");
    let attemptText = document.getElementById("attempts");

    if (!userGuess) {
        message.textContent = "Please enter a number!";
        return;
    }

    attempts++;

    if (userGuess === randomNumber) {
        message.textContent = "🎉 Correct! You guessed the number!";
        attemptText.textContent = "Attempts: " + attempts;
    } else if (userGuess < randomNumber) {
        message.textContent = "Too low! Try again.";
        attemptText.textContent = "Attempts: " + attempts;
    } else {
        message.textContent = "Too high! Try again.";
        attemptText.textContent = "Attempts: " + attempts;
    }
}

function resetGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("message").textContent = "";
    document.getElementById("attempts").textContent = "";
    document.getElementById("guessInput").value = "";
}