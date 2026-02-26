/* =====================================================
   CORE PLAYER STATE
===================================================== */
const Player = {
  score: 0,
  xp: 0,
  level: 1,
  currentGame: null,
  unlocked: ["html"],
  levelMap: {
    html: 0,
    css: 0,
    js: 0,
    logic: 0,
    dom: 0,
    maze: 0,
    event: 0,
    memory: 0,
    dragdrop: 0,
    sandbox: 0,
  },
};

/* =====================================================
   GLOBAL REFERENCES
===================================================== */
const gameView = document.getElementById("gameView");
const gameContent = document.getElementById("gameContent");
const gameGrid = document.querySelector(".games-grid");

let timerId = null;

/* =====================================================
   UI NAVIGATION
===================================================== */
function openGame(game) {
  if (!Player.unlocked.includes(game)) {
    alert("🔒 Finish previous games first");
    return;
  }
  Player.currentGame = game;
  gameView.classList.remove("hidden");
  gameGrid.classList.add("hidden");
  startGame(game);
}

function closeGame() {
  clearInterval(timerId);
  gameView.classList.add("hidden");
  gameGrid.classList.remove("hidden");
  gameContent.innerHTML = "";
}

// =====================================================
//    ENGINE HELPERS
// ========================================
function startTimer(seconds, onFail) {
  clearInterval(timerId);
  const timerEl = document.getElementById("timer");
  let t = seconds;
  if (timerEl) timerEl.textContent = t;

  timerId = setInterval(() => {
    t--;
    if (timerEl) timerEl.textContent = t;
    if (t <= 0) {
      clearInterval(timerId);
      onFail();
    }
  }, 1000);
}

function updateProgress(percent) {
  const bar = document.querySelector(".progress-fill");
  if (bar) bar.style.width = percent + "%";
}

function win(game) {
  clearInterval(timerId);
  Player.xp += 20;
  unlockNext(game);

  gameContent.innerHTML += `
    <div class="result win">
      🎉 Level Complete!
      <button onclick="nextLevel('${game}')">Next</button>
    </div>
  `;
}

function lose(game) {
  clearInterval(timerId);
  gameContent.innerHTML += `
    <div class="result lose">
      ❌ Try Again
      <button onclick="retryLevel('${game}')">Retry</button>
    </div>
  `;
}

function retryLevel(game) {
  startGame(game);
}

function nextLevel(game) {
  Player.levelMap[game]++;
  startGame(game);
}

function unlockNext(game) {
  const order = [
    "html",
    "css",
    "js",
    "logic",
    "dom",
    "maze",
    "event",
    "memory",
    "dragdrop",
    "sandbox",
  ];
  const idx = order.indexOf(game);
  const next = order[idx + 1];
  if (next && !Player.unlocked.includes(next)) {
    Player.unlocked.push(next);
  }
}

/* =====================================================
   GAME ROUTER
===================================================== */
function startGame(type) {
  Player.currentGame = type;
  const games = {
    html: loadHTMLGame,
    css: loadCSSGame,
    js: loadJSDebug,
    logic: loadLogicGame,
    dom: loadDOMGame,
    maze: loadMazeGame,
    event: loadEventGame,
    memory: loadMemoryGame,
    dragdrop: loadDragDropGame,
    sandbox: loadSandboxGame,
  };
  games[type]();
}

/* =====================================================
   HTML BUILDER GAME
===================================================== */
const htmlLevels = [
  ["<html>", "<head>", "<body>"],
  ["<header>", "<main>", "<footer>"],
  ["<nav>", "<ul>", "<li>"],
  ["<form>", "<label>", "<input>"],
  ["<section>", "<article>", "<aside>"],
];

function loadHTMLGame() {
  const level = Player.levelMap.html;
  if (!htmlLevels[level]) {
    win("html"); // no more levels
    return;
  }

  const correct = htmlLevels[level];
  let index = 0;

  // Display UI
  gameContent.innerHTML = `
    <h2>HTML Builder</h2>
    <p>Select the tags in correct order</p>
    <div class="hud">⏱ <span id="timer">30</span>s</div>
    <div class="progress-bar"><div class="progress-fill"></div></div>
    <div class="options"></div>
  `;
  const box = gameContent.querySelector(".options");

  // Shuffle options
  const shuffled = shuffle([...correct]);
  shuffled.forEach((tag) => {
    const btn = document.createElement("button");
    btn.textContent = tag;
    btn.onclick = () => {
      if (tag === correct[index]) {
        index++;
        updateProgress((index / correct.length) * 100);
        btn.disabled = true;
        if (index === correct.length) win("html");
      } else {
        lose("html");
      }
    };
    box.appendChild(btn);
  });

  startTimer(30, () => lose("html"));
}

/* =====================================================
   CSS GAME
===================================================== */
/* =========================
   CSS GAME WITH MECHANICS
========================= */
const cssLevels = [
  { property: "padding", question: "Which property adds space **inside** an element?" },
  { property: "margin", question: "Which property adds space **outside** an element?" },
  { property: "border", question: "Which property adds a border around an element?" },
  { property: "border-radius", question: "Which property rounds the corners?" },
  { property: "box-sizing", question: "Which property changes how width & height are calculated?" },
];

function loadCSSGame() {
  const l = Player.levelMap.css;
  const levelData = cssLevels[l];
  let lives = 3;
  let answered = false;

  // Build UI
  gameContent.innerHTML = `
    <h2>CSS Box Model</h2>
    <p>${levelData.question}</p>
    <div class="hud">❤️ Lives: <span id="cssLives">${lives}</span> | ⏱ <span id="timer">20</span>s</div>
    <div class="progress-bar"><div class="progress-fill"></div></div>
    <div class="options"></div>
  `;

  const box = gameContent.querySelector(".options");
  const options = shuffle(cssLevels.map(c => c.property));

  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => {
      if (answered) return;

      if (opt === levelData.property) {
        answered = true;
        updateProgress(100);
        win("css");
      } else {
        lives--;
        document.getElementById("cssLives").textContent = lives;
        // shake effect
        gameContent.classList.add("shake");
        setTimeout(() => gameContent.classList.remove("shake"), 400);

        if (lives <= 0) {
          answered = true;
          lose("css");
        }
      }
    };
    box.appendChild(btn);
  });

  // Timer
  let time = 20;
  const timerEl = document.getElementById("timer");
  timerEl.textContent = time;

  const cssTimer = setInterval(() => {
    if (answered) {
      clearInterval(cssTimer);
      return;
    }
    time--;
    timerEl.textContent = time;
    if (time <= 0) {
      clearInterval(cssTimer);
      lose("css");
    }
  }, 1000);
}

/* =====================================================
   JS DEBUG GAME
===================================================== */
/* =========================
   PLAYER STATE (JS DEBUG)
========================= */
if (!window.Player) window.Player = {};

Player.currentGame = Player.currentGame || "";
Player.levelMap = Player.levelMap || {};
Player.levelMap.js = Number(Player.levelMap.js) || 0;

Player.score = Number(Player.score) || 0;
Player.lives = Number(Player.lives) || 3;
Player.streak = Number(Player.streak) || 0;


/* =========================
   JS DEBUG LEVELS
========================= */
const jsLevels = [
  {
    code: [
      "let x = 5;",
      "if (x = 5) {",
      "  console.log(x);",
      "}"
    ],
    bugLine: 2,
    explanation:
      "You used assignment (=) instead of comparison (== or ===).",
  },
  {
    code: [
      "const total;",
      "console.log(total);"
    ],
    bugLine: 1,
    explanation:
      "Const variables must be initialized when declared.",
  },
  {
    code: [
      "let i = 0;",
      "while (i < 5) {",
      "  console.log(i);",
      "}"
    ],
    bugLine: 2,
    explanation:
      "The loop variable i is never updated, causing an infinite loop.",
  },
  {
    code: [
      "function test() {",
      "  let value = 10;",
      "}",
      "console.log(value);"
    ],
    bugLine: 4,
    explanation:
      "Variables declared inside a function are not accessible outside.",
  },
  {
    code: [
      "let price = '10';",
      "let total = price + 5;",
      "console.log(total);"
    ],
    bugLine: 2,
    explanation:
      "String + number causes concatenation instead of addition.",
  },
];

/* =========================
   HELPERS
========================= */
function renderCode(lines) {
  return lines
    .map((line, i) => `${i + 1}. ${line}`)
    .join("\n");
}

/* =========================
   UI RENDERERS (MATCH HTML)
========================= */
function setInputUI(title, content, placeholder, onSubmit) {
  const app = document.getElementById("gameContent");

  app.innerHTML = `
    <h2>${title}</h2>

    <pre class="code-box">${content}</pre>

    <div class="debug-input">
      <input id="debugInput" placeholder="${placeholder}" />
      <button id="submitDebug">Submit</button>
    </div>

    <div class="status-bar">
  ❤️ Lives: ${Player.lives} |
  ⭐ Score: ${Player.score || 0}
</div>

  `;

  document.getElementById("submitDebug").onclick = () => {
    const value = document.getElementById("debugInput").value.trim();
    onSubmit(value);
  };
}
function showFeedbackWithNext(title, message, onNext) {
  const app = document.getElementById("gameContent");

  app.innerHTML = `
    <h2>${title}</h2>
    <p>${message.replace(/\n/g, "<br>")}</p>
    <button id="nextBtn">Next</button>
  `;

  document.getElementById("nextBtn").onclick = onNext;
}


function setUI(title, message, buttons, onClick) {
  const app = document.getElementById("gameContent");

  app.innerHTML = `
    <h2>${title}</h2>
    <p>${message.replace(/\n/g, "<br>")}</p>
    <button id="uiBtn">${buttons[0]}</button>
  `;

  document.getElementById("uiBtn").onclick = onClick;
}

/* =========================
   GAME FLOW
========================= */
function loadJSDebug() {
  const level = Player.levelMap.js;
  const data = jsLevels[level];

  if (!data) {
    setUI(
      "🏁 JS Debug Quest",
      `All bugs fixed!\n\nFinal Score: ${Player.score}`,
      ["Replay"],
      () => {
        Player.levelMap.js = 0;
        Player.score = 0;
        Player.lives = 3;
        Player.streak = 0;
        loadJSDebug();
      }
    );
    return;
  }

  setInputUI(
    "🐞 JS Debug Quest",
    renderCode(data.code),
    "Enter the line number where the bug is",
    (input) => handleDebugAnswer(input, data)
  );
}

function handleDebugAnswer(input, data) {
  const line = parseInt(input.replace(/\D/g, ""), 10);

  if (line === data.bugLine) {
    Player.score += 20 + Player.streak * 5;
    Player.streak++;
    Player.levelMap.js++;

    showFeedbackWithNext(
      "✅ Correct!",
      `${data.explanation}\n\n🔥 Streak: ${Player.streak}`,
      loadJSDebug
    );
  } else {
    Player.lives--;
    Player.streak = 0;

    if (Player.lives <= 0) {
      gameOver();
      return;
    }

    showFeedbackWithNext(
      "❌ Wrong Line",
      `The bug is on line ${data.bugLine}.\n\n❤️ Lives left: ${Player.lives}`,
      loadJSDebug
    );
  }
}


function gameOver() {
  setUI(
    "💀 Game Over",
    `Final Score: ${Player.score}`,
    ["Retry"],
    () => {
      Player.levelMap.js = 0;
      Player.score = 0;
      Player.lives = 3;
      Player.streak = 0;
      loadJSDebug();
    }
  );
}

/* =========================
   GAME ENTRY (CALLED BY openGame)
========================= */
function startJSDebugGame() {
  Player.currentGame = "js";
  loadJSDebug();
}



/* =====================================================
   LOGIC GAME
===================================================== */
const logicOps = ["&&", "||", "!", "===", "=="];

function loadLogicGame() {
  const l = Player.levelMap.logic;
  const correct = logicOps[l];

  setUI(
    "Logic Challenge",
    "Choose correct operator",
    shuffle([...logicOps]),
    (choice) => (choice === correct ? win("logic") : lose("logic"))
  );
}

/* =====================================================
   DOM GAME
===================================================== */
const domOps = [
  "getElementById",
  "querySelector",
  "addEventListener",
  "classList.add",
  "textContent",
];

function loadDOMGame() {
  const l = Player.levelMap.dom;
  const correct = domOps[l];

  setUI(
    "DOM Challenge",
    "Select correct DOM method",
    shuffle([...domOps]),
    (choice) => (choice === correct ? win("dom") : lose("dom"))
  );
}

/* =====================================================
   MAZE GAME
===================================================== */
function loadMazeGame() {
  let steps = 0;
  const goal = Player.levelMap.maze + 3;

  setUI("Logic Maze", "Reach the goal", ["➡ Move"], () => {
    steps++;
    updateProgress((steps / goal) * 100);
    if (steps >= goal) win("maze");
  });
}

/* =====================================================
   EVENT CATCHER GAME
===================================================== */
function loadEventGame() {
  let hits = 0;
  const maxHits = 2;
  const options = ["✅", "❌", "❌", "✅"];
  const shuffled = shuffle([...options]);

  setUI("Event Catcher", "Click ✅ only", shuffled, (choice) => {
    if (choice === "✅") hits++;
    updateProgress((hits / maxHits) * 100);
    if (hits === maxHits) win("event");
  });
}

/* =====================================================
   MEMORY MATCH GAME
===================================================== */
function loadMemoryGame() {
  let count = 0;
  const pairs = ["A", "B", "C"];
  const options = shuffle([...pairs, ...pairs]);

  setUI("Memory Match", "Find all pairs", options, () => {
    count++;
    updateProgress((count / options.length) * 100);
    if (count === options.length) win("memory");
  });
}

/* =====================================================
   DRAG & DROP GAME
===================================================== */
function loadDragDropGame() {
  const correct = ["<html>", "<head>", "<body>"];
  let index = 0;
  const shuffled = shuffle([...correct]);

  gameContent.innerHTML = `
    <h2>Drag & Drop HTML</h2>
    <p>Click tags in correct order</p>
    <div class="hud">⏱ <span id="timer">30</span>s</div>
    <div class="progress-bar"><div class="progress-fill"></div></div>
    <div class="options"></div>
  `;

  const box = gameContent.querySelector(".options");
  shuffled.forEach((tag) => {
    const btn = document.createElement("button");
    btn.textContent = tag;
    btn.onclick = () => {
      if (tag === correct[index]) {
        index++;
        updateProgress((index / correct.length) * 100);
        btn.disabled = true;
        if (index === correct.length) win("dragdrop");
      } else {
        lose("dragdrop");
      }
    };
    box.appendChild(btn);
  });

  startTimer(30, () => lose("dragdrop"));
}

/* =====================================================
   SANDBOX GAME
===================================================== */
function loadSandboxGame() {
  gameContent.innerHTML = `
    <h2>Sandbox</h2>
    <p>Click button to change color</p>
    <div class="hud">⏱ <span id="timer">15</span>s</div>
    <div class="progress-bar"><div class="progress-fill"></div></div>
    <div id="box" style="width:100px;height:100px;background:#ff7a18;margin:20px auto"></div>
    <button id="act">Change Color</button>
  `;
  document.getElementById("act").onclick = () => {
    document.getElementById("box").style.background = "green";
    updateProgress(100);
    win("sandbox");
  };
  startTimer(15, () => lose("sandbox"));
}

/* =====================================================
   UTILS
===================================================== */
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}
