// Game Logic
let targetNumber = Math.floor(Math.random() * 100) + 1;
const guessInput = document.getElementById("guessnumber");
const gameMessage = document.getElementById("gameMessage");
const checkBtn = document.getElementById("checkBtn");



document.querySelector(".button2").addEventListener("click", () => {
    
    document.getElementById("features").scrollIntoView({ behavior: 'smooth' });
});

function checkGuess() {
    const userGuess = Number(guessInput.value);

    if (!userGuess || userGuess < 1 || userGuess > 100) {
        gameMessage.textContent = "❌ Enter a number between 1-100!";
        gameMessage.style.color = "#ff4d4d";
        return;
    }

    if (userGuess === targetNumber) {
        gameMessage.textContent = "🎉 Jackpot! You won 10% Discount! Code: NEON10";
        gameMessage.style.color = "#00ffcc";
        
        setTimeout(() => {
            alert("New Game Starting...");
            location.reload();
        }, 3000);
    } else if (userGuess > targetNumber) {
        gameMessage.textContent = "📉 Too High! Try smaller.";
        gameMessage.style.color = "orange";
    } else {
        gameMessage.textContent = "📈 Too Low! Try bigger.";
        gameMessage.style.color = "orange";
    }

    guessInput.value = "";
    guessInput.focus();
}

// Event Listeners
checkBtn.addEventListener("click", checkGuess);

guessInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") checkGuess();
});

// Buy Now Button Action
document.querySelector(".button1").addEventListener("click", () => {
    alert("Thank you! Phantom Edition booking is opening soon.");
});

