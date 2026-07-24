let guessedNumber = Math.ceil(Math.random() * 20);
console.log(guessedNumber);

const checkButton = document.querySelector("#check-button");
const rightArea = document.querySelector("#right");

const firstChild = rightArea.children[0];
const ScoreChild = document.querySelector("#score");
const highScoreChild = document.querySelector("#Highscore");

let score = 20;
let highScore = 0;

ScoreChild.textContent = score;
highScoreChild.textContent = highScore;

checkButton.addEventListener("click", function (e) {
  const userInput = Number(document.querySelector("input").value);

  if (!userInput) {
    firstChild.textContent = "Please enter a valid number!";
    return;
  }

  if (userInput === guessedNumber) {
    firstChild.textContent = "🎉 Correct Number! You Won!";

    if (score > highScore) {
      highScore = score;
      highScoreChild.textContent = highScore;
    }

  } else if (userInput !== guessedNumber) {
    if (score > 1) {
      const diff = Math.abs(guessedNumber - userInput);
      let message = "";

      if (diff <= 2) {
        message = userInput > guessedNumber ? "Slightly high! Almost there..." : "Slightly low! Almost there...";
      } else if (diff <= 5) {
        message = userInput > guessedNumber ? "Too high!" : "Too low!";
      } else {
        message = userInput > guessedNumber ? "Way too high!" : "Way too low!";
      }

      firstChild.textContent = message;
      score--;
      ScoreChild.textContent = score;
    } else {
      score = 0;
      ScoreChild.textContent = score;
      firstChild.textContent = "💥 Game Over! You ran out of points.";
    }
  }
});

const againButton = document.querySelector("#Again-button");
 againButton.addEventListener("click" , function (){
    score = 20;
    firstChild.textContent = "Start Guessing...";
    guessedNumber = Math.ceil(Math.random() * 20);
    ScoreChild.textContent = score;

} )
