const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Mark Language"],
    correct: 0
  },
  {
    question: "Which language is used for styling?",
    options: ["HTML", "CSS", "JavaScript"],
    correct: 1
  },
  {
    question: "Which language adds interactivity?",
    options: ["HTML", "CSS", "JavaScript"],
    correct: 2
  },
  {
    question: "Which property returns only element nodes?",
    options: ["childNodes", "children", "lastChild", "parentNode"],
    correct: 1
  },

   {
    question: "What does the children property return?",
    options: ["Array", "NodeList", "HTMLCollection", "Object"],
    correct: 2
  },
];

let currentQuestion = Number(localStorage.getItem("currentQuestion"));
let score = Number(localStorage.getItem("score"));

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

showQuestion();

function showQuestion() {
  nextBtn.disabled = true;
  optionsEl.innerHTML = "";

  questionEl.textContent = questions[currentQuestion].question;

  questions[currentQuestion].options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(index);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected) {
  if (selected === questions[currentQuestion].correct) {
    score++;
    localStorage.setItem("score", score);
  }
  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  localStorage.setItem("currentQuestion", currentQuestion);

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    // 🔥 THIS IS THE MOST IMPORTANT LINE
    localStorage.setItem("totalQuestions", questions.length);

    window.location.href = "result.html";
  }
});

