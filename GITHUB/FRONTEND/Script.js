let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 5;

const input = document.getElementById("guessInput");
const message = document.getElementById("message");
const button = document.getElementById("submitBtn");

console.log("🎲 Game started! Random number is:", randomNumber);

button.addEventListener("click", checkGuess);

function checkGuess() {
  const userGuess = Number(input.value);
  console.log("🧮 You guessed:", userGuess);

  // Check for valid input
  if (!userGuess || userGuess < 1 || userGuess > 100) {
    message.textContent = "⚠️ Please enter a number between 1 and 100!";
    message.style.color = "orange";
    console.warn("⚠️ Invalid guess:", userGuess);
    return;
  }

  // Check the guess
  if (userGuess === randomNumber) {
    message.textContent = `🎉 Congratulations! You guessed it right! The number was ${randomNumber}`;
    message.style.color = "green";
    console.log("✅ Correct guess! The number was:", randomNumber);
    restartGame();
  } else {
    attempts--;
    if (attempts > 0) {
      message.textContent = userGuess < randomNumber
        ? `📉 Too low! Try again (${attempts} attempts left)`
        : `📈 Too high! Try again (${attempts} attempts left)`;
      message.style.color = "red";
      console.log(
        userGuess < randomNumber
          ? "⬇️ Too low!"
          : "⬆️ Too high!",
        `Attempts left: ${attempts}`
      );
    } else {
      message.textContent = `❌ Out of attempts! The correct number was ${randomNumber}. Restarting game...`;
      message.style.color = "red";
      console.error("❌ Out of attempts! Correct number was:", randomNumber);
      restartGame();
    }
  }

  // Clear input
  input.value = "";
}

function restartGame() {
  // Disable input & button temporarily
  input.disabled = true;
  button.disabled = true;

  // Restart after 2 seconds
  setTimeout(() => {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 5;
    input.disabled = false;
    button.disabled = false;
    input.value = "";
    message.textContent = "🔁 New game started! Guess a number between 1 and 100.";
    message.style.color = "black";
    console.log("🔄 New game started! Random number is:", randomNumber);
  }, 2000);
}
