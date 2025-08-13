let randomNumber = Math.floor(Math.random() * 100) + 1;

const guesses = document.querySelector(".guesses");
const result = document.querySelector(".result");
const guessSubmit = document.querySelector(".guessSubmit");
const guessEnter = document.querySelector(".guessEnter");

let guessCount = 1;
let resetButton;

function checkGuess() {
    const userGuess = Number(guessEnter.value);
    if (guessCount === 1) {
        guesses.textContent = "Previous guesses:"
    }
    guesses.textContent = `${guesses.textContent} ${userGuess}`;

    if (userGuess === randomNumber) {
        result.textContent = "Correct! You got it right!";
        result.style.backgroundColor = "green";
        setGameOver();
    } 
    
    else {
        result.style.backgroundColor = "#514f70ff";
        }
        if (userGuess < randomNumber) {
            result.textContent = "Higher!";
        } else if (userGuess > randomNumber) {
            result.textContent = "Lower!";
        }
        if (guessCount === 5 && userGuess !== randomNumber) {
            result.textContent += " Last guess!";
    }
        if (guessCount === 6 && userGuess !== randomNumber) {
        result.textContent = `GAME OVER!!! The number was ${randomNumber}.`;
        result.style.backgroundColor = "red";
        setGameOver(); 
    }

    guessCount++;
    guessEnter.value = "";
    guessEnter.focus();
}

guessSubmit.addEventListener('click', checkGuess);

function setGameOver() {
    guessEnter.disabled = true;
    guessSubmit.disabled = true;
    resetButton = document.createElement("button");
    resetButton.textContent = "Restart?";
    document.body.append(resetButton);
    guessSubmit.parentNode.insertBefore(resetButton, guessSubmit.nextSibling);
    resetButton.style.marginTop = "10px";
    resetButton.addEventListener("click", resetGame);
}

function resetGame() {
    guessCount = 1;

    const resetParas = document.querySelectorAll(".resultParas p");
    for (const resetPara of resetParas) {
        resetPara.textContent = "";
    }

    resetButton.parentNode.removeChild(resetButton);

    guessEnter.disabled = false;
    guessSubmit.disabled = false;
    guessEnter.value = "";
    guessEnter.focus();

    result.style.backgroundColor = "white";

    randomNumber = Math.floor(Math.random() * 100) + 1;
}