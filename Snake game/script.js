const gameContainer = document.getElementById("gameContainer");
const scoreDisplay = document.getElementById("score");

for (let i = 1; i <= 1600; i++) {
  const pixel = document.createElement("div");
  pixel.classList.add("pixel");
  pixel.id = "pixel" + i;
  gameContainer.appendChild(pixel);
}

let snake = [761];
let direction = "right";
let score = 0;
let food = generateFood();

function drawSnake() {
  document
    .querySelectorAll(".snakeBodyPixel")
    .forEach((p) => p.classList.remove("snakeBodyPixel"));
  snake.forEach((id) =>
    document.getElementById("pixel" + id).classList.add("snakeBodyPixel")
  );
}

function generateFood() {
  let foodPixel;
  do {
    foodPixel = Math.floor(Math.random() * 1600) + 1;
  } while (snake.includes(foodPixel));
  document.getElementById("pixel" + foodPixel).classList.add("food");
  return foodPixel;
}

function moveSnake() {
  let head = snake[0];
  let newHead;

  if (direction === "right") newHead = head + 1;
  else if (direction === "left") newHead = head - 1;
  else if (direction === "up") newHead = head - 40;
  else if (direction === "down") newHead = head + 40;

  // Wall or self collision
  if (
    newHead < 1 ||
    newHead > 1600 ||
    (direction === "right" && head % 40 === 0) ||
    (direction === "left" && (head - 1) % 40 === 0) ||
    snake.includes(newHead)
  ) {
    alert("Game Over! Final Score: " + score);
    location.reload();
    return;
  }

  snake.unshift(newHead);

  // Eating food
  if (newHead === food) {
    score++;
    scoreDisplay.textContent = score;
    document.getElementById("pixel" + food).classList.remove("food");
    food = generateFood();
  } else {
    snake.pop(); // remove tail
  }

  drawSnake();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && direction !== "down") direction = "up";
  else if (e.key === "ArrowDown" && direction !== "up") direction = "down";
  else if (e.key === "ArrowLeft" && direction !== "right") direction = "left";
  else if (e.key === "ArrowRight" && direction !== "left") direction = "right";
});

// Start game
drawSnake();
setInterval(moveSnake, 100);
