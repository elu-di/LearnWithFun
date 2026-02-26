const quizzes = {
  easy: [
    {
      q: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "HighText Machine Language",
        "HyperTool Multi Language",
        "Home Tool Markup Language",
      ],
      answer: 0,
      explanation: "HTML structures web content.",
    },
    {
      q: "Which language is used for styling web pages?",
      options: ["HTML", "CSS", "JavaScript", "Python"],
      answer: 1,
      explanation: "CSS controls layout, colors, and fonts.",
    },
    {
      q: "Which HTML tag is used to define a paragraph?",
      options: ["<p>", "<div>", "<span>", "<h1>"],
      answer: 0,
      explanation: "<p> defines a paragraph of text.",
    },
    {
      q: "Which HTML tag creates a hyperlink?",
      options: ["<a>", "<link>", "<href>", "<url>"],
      answer: 0,
      explanation: "The <a> tag is used for links.",
    },
  ],
  medium: [
    {
      q: "What is the main purpose of JavaScript?",
      options: [
        "Styling pages",
        "Structuring content",
        "Adding interactivity",
        "Storing data",
      ],
      answer: 2,
      explanation: "JavaScript adds interactivity to websites.",
    },
    {
      q: "Which part of web development handles databases?",
      options: ["Frontend", "Backend", "UI", "Browser"],
      answer: 1,
      explanation: "Backend manages servers and databases.",
    },
    {
      q: "Which JS keyword declares a variable that cannot be reassigned?",
      options: ["const", "let", "var", "immutable"],
      answer: 0,
      explanation: "const defines a constant variable.",
    },
    {
      q: "Which JS method adds an element at the end of an array?",
      options: ["push()", "pop()", "shift()", "unshift()"],
      answer: 0,
      explanation: "push() adds elements to the end of an array.",
    },
  ],
  hard: [
    {
      q: "What happens first when a website loads?",
      options: [
        "CSS is executed",
        "JavaScript runs",
        "HTML is parsed",
        "Database is queried",
      ],
      answer: 2,
      explanation: "HTML is parsed first by the browser.",
    },
    {
      q: "Which concept helps websites adapt to screen sizes?",
      options: ["SEO", "Responsive Design", "Hosting", "Backend Logic"],
      answer: 1,
      explanation: "Responsive design adapts layouts for different devices.",
    },
    {
      q: "Which JS method selects an element by ID?",
      options: [
        "getElementById()",
        "querySelectorAll()",
        "getElementsByClassName()",
        "selectById()",
      ],
      answer: 0,
      explanation: "getElementById('id') returns a single element.",
    },
    {
      q: "Which CSS property changes the text size?",
      options: ["font-size", "text-size", "font-style", "text-style"],
      answer: 0,
      explanation: "Use font-size to adjust text size.",
    },
  ],
};

let currentLevel = "",
  currentIndex = 0,
  score = 0,
  selectedOnce = false,
  levelQuestions = [];

function startQuiz(level) {
  currentLevel = level;
  levelQuestions = quizzes[level];
  currentIndex = 0;
  score = 0;
  selectedOnce = false;

  document.querySelector(".quiz-levels").classList.add("hidden");
  document.getElementById("quizBox").classList.remove("hidden");
  document.getElementById("resultBox").classList.add("hidden");
  hideCelebration();
  showQuestion();
}

function showQuestion() {
  const q = levelQuestions[currentIndex];
  document.getElementById("question").textContent = q.q;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";
  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(index);
    answersDiv.appendChild(btn);
  });
}

function selectAnswer(selected) {
  if (selectedOnce) return;
  selectedOnce = true;

  const q = levelQuestions[currentIndex];
  document.querySelectorAll("#answers button").forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer)
      (btn.style.background = "#16a34a"), (btn.style.color = "#fff");
    if (idx === selected && idx !== q.answer)
      (btn.style.background = "#dc2626"), (btn.style.color = "#fff");
  });

  if (selected === q.answer) score++;
  showExplanation(q.explanation);
}

function showExplanation(text) {
  let exp = document.getElementById("explanation");
  if (!exp) {
    exp = document.createElement("p");
    exp.id = "explanation";
    exp.className = "explanation";
    document.getElementById("quizBox").appendChild(exp);
  }
  exp.textContent = "Explanation: " + text;
}

function nextQuestion() {
  selectedOnce = false;
  const exp = document.getElementById("explanation");
  if (exp) exp.remove();
  currentIndex++;
  if (currentIndex < levelQuestions.length) showQuestion();
  else showResult();
}

function showResult() {
  document.getElementById("quizBox").classList.add("hidden");
  document.getElementById("resultBox").classList.remove("hidden");
  document.getElementById(
    "scoreText"
  ).textContent = `You scored ${score} out of ${levelQuestions.length}`;
  saveProgress();
  showCelebration(score, levelQuestions.length);
}

function backToLevels() {
  document.getElementById("resultBox").classList.add("hidden");
  document.querySelector(".quiz-levels").classList.remove("hidden");
  document.getElementById("quizBox").classList.add("hidden");
  hideCelebration();
  currentIndex = 0;
  score = 0;
  selectedOnce = false;
}

function saveProgress() {
  const progress = JSON.parse(localStorage.getItem("quizProgress")) || {};
  progress[currentLevel] = score;
  localStorage.setItem("quizProgress", JSON.stringify(progress));
  unlockLevels();
  showBadges(progress);
}

function unlockLevels() {
  const progress = JSON.parse(localStorage.getItem("quizProgress")) || {};
  if (progress.easy !== undefined) {
    const btn = document.getElementById("mediumBtn");
    btn.disabled = false;
    btn.textContent = "Medium";
    btn.onclick = () => startQuiz("medium");
  }
  if (progress.medium !== undefined) {
    const btn = document.getElementById("hardBtn");
    btn.disabled = false;
    btn.textContent = "Hard";
    btn.onclick = () => startQuiz("hard");
  }
}

function showBadges(progress) {
  const mapping = [
    ["easy", "easyBadge"],
    ["medium", "mediumBadge"],
    ["hard", "hardBadge"],
  ];
  mapping.forEach(([lvl, badgeId]) => {
    const b = document.getElementById(badgeId);
    if (progress[lvl] > 0) {
      b.classList.remove("hidden");
      setTimeout(() => b.classList.add("unlocked"), 50);
    }
  });
}

// Celebration
function showCelebration(score, total) {
  if (score === total)
    document.getElementById("celebration").classList.remove("hidden");
  launchConfetti();
}
function hideCelebration() {
  document.getElementById("celebration").classList.add("hidden");
}

function launchConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const confetti = [];
  const colors = ["#22c55e", "#2563eb", "#facc15"];
  for (let i = 0; i < 150; i++)
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 2,
      d: Math.random() * 5 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach((c) => {
      ctx.beginPath();
      ctx.fillStyle = c.color;
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fill();
      c.y += c.d;
      if (c.y > canvas.height) c.y = 0;
    });
    frame++;
    if (frame < 300) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

window.onload = () => {
  unlockLevels();
  const progress = JSON.parse(localStorage.getItem("quizProgress")) || {};
  showBadges(progress);
};
