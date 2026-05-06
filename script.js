let player = document.getElementById("player");
let game = document.getElementById("game");
let scoreText = document.getElementById("score");
let mensaje = document.getElementById("mensaje");

let x = 100;
let y = 100;
let speed = 5;
let puntos = 0;

let keys = {};
let gameOver = false;

// enemigo
let enemy = document.createElement("div");
enemy.style.width = "40px";
enemy.style.height = "40px";
enemy.style.background = "red";
enemy.style.position = "absolute";
game.appendChild(enemy);

let ex = 700;
let ey = 400;
let enemySpeed = 1.2;

// teclado
window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

// crear estrellas
function crearEstrella() {
  let star = document.createElement("div");
  star.classList.add("star");

  star.style.left = Math.random() * 850 + "px";
  star.style.top = Math.random() * 450 + "px";

  game.appendChild(star);
}

// estrellas iniciales
for (let i = 0; i < 5; i++) {
  crearEstrella();
}

// colisión
function colision(a, b) {
  let r1 = a.getBoundingClientRect();
  let r2 = b.getBoundingClientRect();

  return (
    r1.left < r2.right &&
    r1.right > r2.left &&
    r1.top < r2.bottom &&
    r1.bottom > r2.top
  );
}

// loop del juego
function gameLoop() {

  if (gameOver) return;

  // movimiento
  if (keys["ArrowRight"]) x += speed;
  if (keys["ArrowLeft"]) x -= speed;
  if (keys["ArrowUp"]) y -= speed;
  if (keys["ArrowDown"]) y += speed;

  // límites
  x = Math.max(0, Math.min(860, x));
  y = Math.max(0, Math.min(460, y));

  player.style.left = x + "px";
  player.style.top = y + "px";

  // enemigo sigue
  if (x > ex) ex += enemySpeed;
  if (x < ex) ex -= enemySpeed;
  if (y > ey) ey += enemySpeed;
  if (y < ey) ey -= enemySpeed;

  enemy.style.left = ex + "px";
  enemy.style.top = ey + "px";

  // perder
  if (colision(player, enemy)) {
    gameOver = true;
    mensaje.style.display = "block";
    mensaje.innerText = " ¡PERDISTE!";

    setTimeout(() => {
      location.reload();
    }, 2000);
  }

  // recoger estrellas
  document.querySelectorAll(".star").forEach(star => {
    if (colision(player, star)) {
      star.remove();
      puntos++;
      scoreText.textContent = puntos;

      crearEstrella();
    }
  });

  requestAnimationFrame(gameLoop);
}

gameLoop();