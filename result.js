const score = localStorage.getItem("score");
const total = localStorage.getItem("totalQuestions");

document.getElementById("finalScore").textContent =
  `You scored ${score} out of ${total}`;
  
function restartQuiz() {
  localStorage.clear();
  window.location.href = "index.html";
}
