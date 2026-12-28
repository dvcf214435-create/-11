// Приветствие только на главной странице
if (document.title.includes("Главная")) {
  alert("Добро пожаловать в ORBITAL DROP.");
}

// 1. Фильтр и сборщик в Арсенале
function filterItems(type) {
  let cards = document.querySelectorAll(".item-card");
  for (let i = 0; i < cards.length; i++) {
    if (type === "all" || cards[i].dataset.type === type) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
}

function equip(slot, name) {
  if (slot === "weapon") {
    document.getElementById("slot-weapon").textContent = name;
  } else {
    document.getElementById("slot-strat").textContent = name;
  }
}

// 2. Подсветка уязвимых мест в Бестиарии
function toggleWeak(card) {
  card.classList.toggle("show-weak");
}

// 3. Аим-тренажёр на Полигоне
let score = 0;
let timeLeft = 20;
let gameInterval = null;

let bestDisplay = document.getElementById("best-score");
if (bestDisplay) {
  bestDisplay.textContent = localStorage.getItem("orbital_best") || 0;
}

function startAimGame() {
  let arena = document.getElementById("arena");
  if (!arena) return;

  score = 0;
  timeLeft = 20;
  document.getElementById("score").textContent = score;
  document.getElementById("timer").textContent = timeLeft;

  clearInterval(gameInterval);
  spawnTarget();

  gameInterval = setInterval(function () {
    timeLeft--;
    document.getElementById("timer").textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(gameInterval);
      arena.innerHTML = "";
      let best = Number(localStorage.getItem("orbital_best") || 0);
      if (score > best) {
        localStorage.setItem("orbital_best", score);
        document.getElementById("best-score").textContent = score;
      }
      alert("Тренировка окончена! Ваш счёт: " + score);
    }
  }, 1000);
}

function spawnTarget() {
  let arena = document.getElementById("arena");
  arena.innerHTML = "";

  let target = document.createElement("div");
  target.className = "target";

  let maxX = arena.clientWidth - 50;
  let maxY = arena.clientHeight - 50;
  target.style.left = Math.floor(Math.random() * maxX) + "px";
  target.style.top = Math.floor(Math.random() * maxY) + "px";

  target.onclick = function () {
    score++;
    document.getElementById("score").textContent = score;
    spawnTarget();
  };

  arena.appendChild(target);
}

// 4. Тренажёр стратагем
let arrows = ["↑", "↓", "←", "→"];
let currentCombo = [];
let step = 0;

function newStratagem() {
  currentCombo = [];
  step = 0;
  for (let i = 0; i < 5; i++) {
    let rand = Math.floor(Math.random() * arrows.length);
    currentCombo.push(arrows[rand]);
  }
  document.getElementById("combo-display").textContent = currentCombo.join(" ");
  document.getElementById("combo-status").textContent = "Вводите стрелки!";
}

document.addEventListener("keydown", function (event) {
  if (currentCombo.length === 0) return;

  let keyMap = {
    ArrowUp: "↑",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→"
  };

  let pressed = keyMap[event.key];
  if (!pressed) return;

  event.preventDefault();

  if (pressed === currentCombo[step]) {
    step++;
    if (step === currentCombo.length) {
      document.getElementById("combo-status").textContent = "Комбинация принята! Вызов выполнен.";
      currentCombo = [];
    } else {
      document.getElementById("combo-status").textContent = "Верно: " + step + " из " + currentCombo.length;
    }
  } else {
    step = 0;
    document.getElementById("combo-status").textContent = "Ошибка! Начните комбинацию заново.";
  }
});
