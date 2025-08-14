document.addEventListener("DOMContentLoaded", () => {
  let timerValue = 0;
  let timerInterval = null;

  const startBtn = document.getElementById("startBtn");
  const markDoneBtn = document.getElementById("markDoneBtn");
  const quizBtn = document.getElementById("quizBtn");
  const timerDisplay = document.getElementById("timerValue");
  const quizSection = document.getElementById("quizSection");
  const quizContainer = document.getElementById("quizContainer");
  const submitQuiz = document.getElementById("submitQuiz");
  const quizResult = document.getElementById("quizResult");

  // Dummy quiz data
  const quizData = [
    {
      question: "What does HTML stand for?",
      options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Markup Language"],
      answer: 0
    },
    {
      question: "Which HTML tag is used for the largest heading?",
      options: ["<h6>", "<heading>", "<h1>"],
      answer: 2
    }
  ];

  // Start Course
  startBtn.addEventListener("click", () => {
    startBtn.disabled = true;
    markDoneBtn.disabled = false;
    timerInterval = setInterval(() => {
      timerValue++;
      timerDisplay.textContent = timerValue;
    }, 1000);
  });

  // Mark as Done
  markDoneBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    quizBtn.disabled = false;
    alert("Course marked as done! You can now take the quiz.");
  });

  // Show Quiz
  quizBtn.addEventListener("click", () => {
    quizSection.classList.remove("hide");
    quizContainer.innerHTML = quizData.map((q, idx) => `
      <div class="quiz-question">
        <p><strong>Q${idx + 1}:</strong> ${q.question}</p>
        ${q.options.map((opt, i) => `
          <label>
            <input type="radio" name="q${idx}" value="${i}"> ${opt}
          </label>
        `).join("")}
      </div>
    `).join("");
  });

  // Submit Quiz
  submitQuiz.addEventListener("click", () => {
    let score = 0;
    quizData.forEach((q, idx) => {
      const selected = document.querySelector(`input[name="q${idx}"]:checked`);
      if (selected && parseInt(selected.value) === q.answer) {
        score++;
      }
    });
    quizResult.textContent = `You scored ${score} / ${quizData.length}`;
  });
});
