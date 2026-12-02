
const quizQuestions = [
  {
    question: "Which HTML tag creates a clickable link? (one letter)",
    answer: "a",
    hint: "Short for 'anchor'."
  },
  {
    question: "Which CSS property changes the text color of an element?",
    answer: "color",
    hint: "Just one word, without 'text-'."
  },
  {
    question: "Which keyword declares a variable that can be reassigned in modern JS?",
    answer: "let",
    hint: "Three letters, introduced in ES6 alongside const."
  },
  {
    question: "Which method removes the last item from a JavaScript array?",
    answer: "pop",
    hint: "Sounds like a balloon bursting."
  },
  {
    question: "What does DOM stand for? (first word only)",
    answer: "document",
    hint: "Represents the loaded web page."
  },
  {
    question: "Which HTTP method is used to request data from a server?",
    answer: "get",
    hint: "Three letters, opposite of POST."
  }
];

// 2. Grab simple page elements
const startScreen  = document.getElementById("startScreen");
const quizScreen   = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const bestEl         = document.getElementById("best");
const progressTextEl = document.getElementById("progressText");
const liveScoreEl    = document.getElementById("liveScore");
const progressFillEl = document.getElementById("progressFill");
const questionTextEl = document.getElementById("questionText");
const answerForm     = document.getElementById("answerForm");
const answerInput    = document.getElementById("answerInput");
const submitBtn      = document.getElementById("submitBtn");
const feedbackEl     = document.getElementById("feedback");
const nextBtn        = document.getElementById("nextBtn");
const finalScoreEl   = document.getElementById("finalScore");
const resultMsgEl    = document.getElementById("resultMessage");
const highScoreEl    = document.getElementById("highScoreStatus");

// 3. Quiz state
let currentIndex = 0;
let score = 0;

// Show saved high score on initial load
showSavedBest();

// Button listeners
document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("restartBtn").addEventListener("click", startQuiz);
nextBtn.addEventListener("click", handleNext);
answerForm.addEventListener("submit", handleSubmit);

function startQuiz() {
  currentIndex = 0;
  score = 0;

  startScreen.hidden = true;
  resultScreen.hidden = true;
  quizScreen.hidden = false;

  showQuestion();
}

function showQuestion() {
  const total = quizQuestions.length;
  const current = quizQuestions[currentIndex];

  progressTextEl.textContent = "Question " + (currentIndex + 1) + " of " + total;
  liveScoreEl.textContent = "Score: " + score;
  progressFillEl.style.width = ((currentIndex / total) * 100) + "%";
  questionTextEl.textContent = current.question;

  answerInput.value = "";
  answerInput.disabled = false;
  submitBtn.disabled = false;

  feedbackEl.hidden = true;
  feedbackEl.className = "feedback";
  nextBtn.hidden = true;

  answerInput.focus();
}

function handleSubmit(event) {
  event.preventDefault();

  const rawInput = answerInput.value;
  // Ignore empty submissions
  if (rawInput.trim() === "") {
    answerInput.focus();
    return;
  }

  const current = quizQuestions[currentIndex];

  // Accept either CAPITAL or small letters (and ignore extra spaces)
  const userAnswer = rawInput.trim().toLowerCase();
  const correctAnswer = current.answer.trim().toLowerCase();

  answerInput.disabled = true;
  submitBtn.disabled = true;

  if (userAnswer === correctAnswer) {
    score++;
    liveScoreEl.textContent = "Score: " + score;
    feedbackEl.className = "feedback correct";
    feedbackEl.textContent = "Correct! Nice job.";
  } else {
    feedbackEl.className = "feedback wrong";
    feedbackEl.textContent =
      "Wrong! Correct answer: " + current.answer +
      " | Hint: " + current.hint;
  }

  feedbackEl.hidden = false;
  progressFillEl.style.width = (((currentIndex + 1) / quizQuestions.length) * 100) + "%";

  nextBtn.textContent =
    currentIndex + 1 < quizQuestions.length ? "Next Question" : "See Results";
  nextBtn.hidden = false;
  nextBtn.focus();
}

function handleNext() {
  currentIndex++;
  if (currentIndex < quizQuestions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  const total = quizQuestions.length;
  quizScreen.hidden = true;
  resultScreen.hidden = false;

  finalScoreEl.textContent = score + " / " + total;
  resultMsgEl.textContent = getMessage(score, total);
  highScoreEl.textContent = saveHighScore(score, total);
  showSavedBest();
}

function getMessage(score, total) {
  if (score === total)    return "Perfect score! Excellent work!";
  if (score >= total / 2) return "Good job! Keep practicing.";
  return "Don't give up. Try again!";
}

function saveHighScore(score, total) {
  try {
    const best = Number(localStorage.getItem("quizHighScore")) || 0;
    if (score > best) {
      localStorage.setItem("quizHighScore", score);
      return "New high score: " + score + " / " + total + "!";
    }
    return "Best score: " + best + " / " + total;
  } catch (e) {
    return "High score could not be saved in this browser.";
  }
}

function showSavedBest() {
  try {
    const best = localStorage.getItem("quizHighScore");
    if (best !== null) {
      bestEl.textContent = "Best score: " + best + " / " + quizQuestions.length;
      bestEl.hidden = false;
    } else {
      bestEl.hidden = true;
    }
  } catch (e) {
    bestEl.hidden = true;
  }
}
