let secretNumber = 50;
console.log(secretNumber)
function checkGuess() {
    let guess = Number(document.getElementById("guessInput").value);
    if (guess < secretNumber) {
        alert("Too low!");
    } else if (guess > secretNumber) {
        alert("Too high!");
    } else {
        alert("Correct!");
    }
}
