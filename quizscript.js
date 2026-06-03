const questions = [
  {
    question: "Who is the main JoJo in Part 3: Stardust Crusaders?",
    choices: ["Joseph Joestar", "Jotaro Kujo", "Giorno Giovanna", "Josuke Higashikata"],
    answer: 1
  },
  {
    question: "What is Jotaro Kujo's Stand called?",
    choices: ["Crazy Diamond", "Star Platinum", "The World", "Sticky Fingers"],
    answer: 1
  },
  {
    question: "Which Stand can stop time?",
    choices: ["Hermit Purple", "The World", "Killer Queen", "Gold Experience"],
    answer: 1
  },
  {
    question: "How many parts are there in JoJo's Bizarre Adventure now?",
    choices: ["Part 7", "Part8", "Part 9", "Part 10"],
    answer: 2
  }
];

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

function showQuestion() {
  resultEl.textContent = "";

  const currentQuestion = questions[currentQuestionIndex];
  questionEl.textContent = currentQuestion.question;

  choicesEl.innerHTML = "";

  currentQuestion.choices.forEach((choiceText, index) => {
    const button = document.createElement("button");
    button.textContent = choiceText;
    button.className = "choice-btn";
    button.addEventListener("click", () => selectAnswer(index));
    choicesEl.appendChild(button);
  });
}

function selectAnswer(selectedIndex) {
  const currentQuestion = questions[currentQuestionIndex];

  if (selectedIndex === currentQuestion.answer) {
    score++;
    resultEl.textContent = "YES!";
  } else {
    resultEl.textContent = "NO!";
  }

  const buttons = document.querySelectorAll(".choice-btn");
  buttons.forEach(btn => btn.disabled = true);
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showFinalScore();
  }
});

function showFinalScore() {
  questionEl.textContent = "Quiz finished!";
  choicesEl.innerHTML = "";
  nextBtn.style.display = "none";
   restartBtn.style.display = "block"; 
  resultEl.textContent = `Your score: ${score} / ${questions.length}`;
}

const restartBtn = document.getElementById("restart-btn");

restartBtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  nextBtn.style.display = "block";
  restartBtn.style.display = "none";
  showQuestion();
});

showQuestion();
