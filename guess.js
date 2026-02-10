let secretNumber = Math.floor(Math.random() * 10) + 1;

function checkGuess() {
  let guess = Number(document.getElementById("guessInput").value);

  // clear messages
  document.getElementById("too-low").textContent = "";
  document.getElementById("too-high").textContent = "";
  document.getElementById("correct").textContent = "";

  if (!guess) return;

  if (guess < secretNumber) {
    document.getElementById("too-low").textContent = "⬇️ Too low!";
  } else if (guess > secretNumber) {
    document.getElementById("too-high").textContent = "⬆️ Too high!";
  } else {
    document.getElementById("correct").textContent = "🎉 Correct! You win!";
  }
}
