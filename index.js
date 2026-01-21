function startQuiz() {
  localStorage.setItem("currentQuestion", 0);
  localStorage.setItem("score", 0);
  window.location.href = "quiz.html";
}

const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function () {
  startQuiz();
});

function startQuiz() {
  window.location.href = "quiz.html"; 
}
