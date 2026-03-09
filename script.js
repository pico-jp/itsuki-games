const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const player = {
  x: 80,
  y: canvas.height / 2,
  radius: 26,
  color: "#ff7eb6",
  speed: 4,
};
const pressedKeys = new Set();

function drawBackground() {
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, "#7fd8ff");
  gradient.addColorStop(0.55, "#1f6fb6");
  gradient.addColorStop(1, "#0b2f6b");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawPlayer() {
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
  ctx.fillStyle = player.color;
  ctx.fill();
}

function updatePlayer() {
  if (pressedKeys.has("ArrowUp")) {
    player.y -= player.speed;
  }
  if (pressedKeys.has("ArrowDown")) {
    player.y += player.speed;
  }
  if (pressedKeys.has("ArrowLeft")) {
    player.x -= player.speed;
  }
  if (pressedKeys.has("ArrowRight")) {
    player.x += player.speed;
  }

  const minX = player.radius;
  const maxX = canvas.width - player.radius;
  const minY = player.radius;
  const maxY = canvas.height - player.radius;
  player.x = Math.max(minX, Math.min(maxX, player.x));
  player.y = Math.max(minY, Math.min(maxY, player.y));
}

function tick() {
  updatePlayer();
  drawBackground();
  drawPlayer();
  requestAnimationFrame(tick);
}

document.addEventListener("keydown", (event) => {
  if (event.key.startsWith("Arrow")) {
    pressedKeys.add(event.key);
    event.preventDefault();
  }
});

document.addEventListener("keyup", (event) => {
  if (event.key.startsWith("Arrow")) {
    pressedKeys.delete(event.key);
    event.preventDefault();
  }
});

tick();
