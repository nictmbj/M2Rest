const WHATSAPP_NUMBER = "917978758965";

let currentTopicId = 1;
let currentMode = "study"; // "study" | "quiz"
const quizState = {
  1: {},
  2: {},
  3: {}
};

// DOM Elements
const topicTitleEl = document.getElementById("topicTitle");
const topicSubtitleEl = document.getElementById("topicSubtitle");
const studySection = document.getElementById("studySection");
const quizSection = document.getElementById("quizSection");
const studyCardsEl = document.getElementById("studyCards");
const quizContainerEl = document.getElementById("quizContainer");
const answeredCountEl = document.getElementById("answeredCount");
const totalCountEl = document.getElementById("totalCount");
const liveScoreEl = document.getElementById("liveScore");
const studentNameInput = document.getElementById("studentName");

const studyModeBtn = document.getElementById("studyModeBtn");
const quizModeBtn = document.getElementById("quizModeBtn");
const startQuizFromStudy = document.getElementById("startQuizFromStudy");
const resetQuizBtn = document.getElementById("resetQuizBtn");
const submitQuizBtn = document.getElementById("submitQuizBtn");

const reportModal = document.getElementById("reportModal");
const reportBody = document.getElementById("reportBody");
const sendWhatsappBtn = document.getElementById("sendWhatsappBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const closeModalBtn2 = document.getElementById("closeModalBtn2");

function renderTopic() {
  const topic = window.TOPICS[currentTopicId];
  topicTitleEl.textContent = topic.title;
  topicSubtitleEl.textContent = topic.subtitle;

  // Render Study Notes
  studyCardsEl.innerHTML = topic.notes
    .map(
      (note) => `
      <article class="study-card">
        <h3>${escapeHtml(note.heading)}</h3>
        <p>${escapeHtml(note.body)}</p>
        <ul>
          ${note.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
        </ul>
      </article>
    `
    )
    .join("");

  renderQuiz();
}

function renderQuiz() {
  const topic = window.TOPICS[currentTopicId];
  const answers = quizState[currentTopicId];
  totalCountEl.textContent = topic.mcqs.length;

  quizContainerEl.innerHTML = topic.mcqs
    .map((item, qIndex) => {
      const selected = answers[qIndex];
      const isAnswered = selected !== undefined;
      const isCorrect = isAnswered && selected === item.answer;

      return `
        <div class="mcq-card" id="mcq-${qIndex}">
          <div class="mcq-question">${qIndex + 1}. ${escapeHtml(item.q)}</div>
          <div class="mcq-options">
            ${item.options
              .map((opt, optIndex) => {
                let cls = "option-btn";
                if (isAnswered) {
                  if (optIndex === item.answer) cls += " correct";
                  else if (optIndex === selected) cls += " wrong";
                }
                return `
                  <button
                    class="${cls}"
                    ${isAnswered ? "disabled" : ""}
                    onclick="selectOption(${qIndex}, ${optIndex})"
                  >
                    ${String.fromCharCode(65 + optIndex)}. ${escapeHtml(opt)}
                  </button>
                `;
              })
              .join("")}
          </div>
          ${
            isAnswered
              ? `<div class="mcq-feedback ${isCorrect ? "correct" : "wrong"}">
                  ${
                    isCorrect
                      ? "Correct!"
                      : `Wrong! Right Answer: ${String.fromCharCode(65 + item.answer)}. ${escapeHtml(item.options[item.answer])}`
                  }
                </div>`
              : ""
          }
        </div>
      `;
    })
    .join("");

  updateQuizStats();
}

window.selectOption = function (qIndex, optIndex) {
  if (quizState[currentTopicId][qIndex] !== undefined) return;
  quizState[currentTopicId][qIndex] = optIndex;
  renderQuiz();
};

function updateQuizStats() {
  const topic = window.TOPICS[currentTopicId];
  const answers = quizState[currentTopicId];
  const answeredKeys = Object.keys(answers);
  let score = 0;

  answeredKeys.forEach((k) => {
    if (answers[k] === topic.mcqs[k].answer) score++;
  });

  answeredCountEl.textContent = answeredKeys.length;
  liveScoreEl.textContent = score;
}

function switchMode(mode) {
  currentMode = mode;
  if (mode === "study") {
    studySection.classList.remove("hidden");
    quizSection.classList.add("hidden");
    studyModeBtn.classList.add("active");
    quizModeBtn.classList.remove("active");
  } else {
    studySection.classList.add("hidden");
    quizSection.classList.remove("hidden");
    studyModeBtn.classList.remove("active");
    quizModeBtn.classList.add("active");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openReportModal() {
  const topic = window.TOPICS[currentTopicId];
  const answers = quizState[currentTopicId];
  const total = topic.mcqs.length;
  const attempted = Object.keys(answers).length;
  let correct = 0;

  Object.keys(answers).forEach((k) => {
    if (answers[k] === topic.mcqs[k].answer) correct++;
  });

  const wrong = attempted - correct;
  const percentage = ((correct / total) * 100).toFixed(1);
  const studentName = studentNameInput.value.trim() || "NIELIT O Level Student";

  reportBody.innerHTML = `
    <div class="report-row"><span>Student Name:</span><strong>${escapeHtml(studentName)}</strong></div>
    <div class="report-row"><span>Topic:</span><strong>${escapeHtml(topic.title)}</strong></div>
    <div class="report-row"><span>Total Questions:</span><strong>${total}</strong></div>
    <div class="report-row"><span>Attempted:</span><strong>${attempted}</strong></div>
    <div class="report-row"><span>Correct Answers:</span><strong style="color:var(--success)">${correct}</strong></div>
    <div class="report-row"><span>Wrong Answers:</span><strong style="color:var(--danger)">${wrong}</strong></div>
    <div class="report-row"><span>Final Marks:</span><strong>${correct} / ${total} (${percentage}%)</strong></div>
  `;

  sendWhatsappBtn.onclick = () => {
    const message =
      `*NICT - NIELIT O Level Quiz Report*\n` +
      `Student: ${studentName}\n` +
      `Topic: ${topic.title}\n` +
      `Attempted: ${attempted}/${total}\n` +
      `Correct: ${correct}\n` +
      `Wrong: ${wrong}\n` +
      `Marks: ${correct}/${total} (${percentage}%)`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  reportModal.classList.remove("hidden");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Event Listeners
document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentTopicId = Number(btn.dataset.topic);
    renderTopic();
  });
});

studyModeBtn.addEventListener("click", () => switchMode("study"));
quizModeBtn.addEventListener("click", () => switchMode("quiz"));
startQuizFromStudy.addEventListener("click", () => switchMode("quiz"));

resetQuizBtn.addEventListener("click", () => {
  quizState[currentTopicId] = {};
  renderQuiz();
});

submitQuizBtn.addEventListener("click", openReportModal);
closeModalBtn.addEventListener("click", () => reportModal.classList.add("hidden"));
closeModalBtn2.addEventListener("click", () => reportModal.classList.add("hidden"));

// Initial Render
renderTopic();
