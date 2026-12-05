import { db } from "./firebase-config.js";
import { doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const aadhaar = sessionStorage.getItem("activeStudentAadhaar");
if (!aadhaar) window.location.href = "index.html";

// Map Admin exam names to separate JS files
const EXAM_FILES = {
  Tally: "js/questions/TallyQuestions.js",
  ADCA: "js/questions/ADCAQuestions.js",
  DCA: "js/questions/DCAQuestions.js",
  CC: "js/questions/CCQuestions.js",
  AdvanceExcel: "js/questions/ExcelQuestions.js"
};

let studentData = null;
let examQuestions = [];
let currentIndex = 0;
let userAnswers = new Array(100).fill(null);
// Statuses: 'yellow' (not answered), 'green' (answered), 'red' (skipped)
let boxStatus = new Array(100).fill("yellow");
let timeLeftSeconds = 60 * 60; // 60 minutes
let timerInterval = null;

// Load Student Profile on Instruction Screen
async function initPortal() {
  const snap = await getDoc(doc(db, "students", aadhaar));
  if (!snap.exists()) {
    window.location.href = "index.html";
    return;
  }
  studentData = snap.data();

  document.getElementById("inst-photo").src = studentData.photo;
  document.getElementById("inst-name").textContent = studentData.name;
  document.getElementById("inst-father").textContent = studentData.fatherName;
  document.getElementById("inst-aadhaar").textContent = studentData.aadhaar;
  document.getElementById("inst-dob").textContent = studentData.dob;
  document.getElementById("inst-exam").textContent = studentData.assignedExam;
}

// Dynamically load the specific JS question file assigned by Admin
function loadQuestionScript(examKey) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = EXAM_FILES[examKey] || EXAM_FILES["Tally"];
    script.onload = () => {
      if (typeof QUESTIONS !== "undefined") {
        resolve(QUESTIONS);
      } else {
        reject("QUESTIONS array not found in script.");
      }
    };
    script.onerror = () => reject("Failed to load exam question file.");
    document.body.appendChild(script);
  });
}

// Start Exam Button Click
document.getElementById("start-exam-btn").addEventListener("click", async () => {
  try {
    examQuestions = await loadQuestionScript(studentData.assignedExam);
    userAnswers = new Array(examQuestions.length).fill(null);
    boxStatus = new Array(examQuestions.length).fill("yellow");

    // Populate Left Top Student Info
    document.getElementById("exam-photo").src = studentData.photo;
    document.getElementById("exam-student-name").textContent = studentData.name;
    document.getElementById("exam-course-label").textContent = `Exam: ${studentData.assignedExam}`;

    // Switch Screens
    document.getElementById("instruction-screen").classList.add("hidden");
    document.getElementById("exam-screen").classList.remove("hidden");

    buildPalette();
    renderQuestion(0);
    startTimer();
  } catch (err) {
    alert("Error loading exam: " + err);
  }
});

// Build 1 to 100 Boxes in Left Bottom Pane
function buildPalette() {
  const grid = document.getElementById("question-palette");
  grid.innerHTML = "";
  examQuestions.forEach((_, idx) => {
    const btn = document.createElement("button");
    btn.textContent = idx + 1;
    btn.className = `q-box ${boxStatus[idx]}`;
    btn.id = `palette-box-${idx}`;
    btn.onclick = () => renderQuestion(idx);
    grid.appendChild(btn);
  });
}

function updatePaletteColors() {
  examQuestions.forEach((_, idx) => {
    const box = document.getElementById(`palette-box-${idx}`);
    if (box) {
      box.className = `q-box ${boxStatus[idx]} ${idx === currentIndex ? "current-q" : ""}`;
    }
  });
}

// Render Current Question in Right Pane
function renderQuestion(index) {
  currentIndex = index;
  const q = examQuestions[index];

  document.getElementById("q-number-title").textContent = `Question ${index + 1} of ${examQuestions.length}`;
  document.getElementById("q-text-en").textContent = q.en;
  document.getElementById("q-text-hi").textContent = q.hi || "";

  const optContainer = document.getElementById("options-container");
  optContainer.innerHTML = "";

  q.options.forEach((opt, optIdx) => {
    const label = document.createElement("label");
    label.className = `option-card ${userAnswers[index] === optIdx ? "selected" : ""}`;
    label.innerHTML = `
      <input type="radio" name="option" value="${optIdx}" ${userAnswers[index] === optIdx ? "checked" : ""} />
      <span class="opt-badge">${opt.label}</span>
      <span>${opt.text}</span>
    `;
    label.onclick = () => {
      userAnswers[index] = optIdx;
      document.querySelectorAll(".option-card").forEach(el => el.classList.remove("selected"));
      label.classList.add("selected");
    };
    optContainer.appendChild(label);
  });

  updatePaletteColors();
}

// Save & Next -> Marks Box GREEN if answered, otherwise keeps YELLOW
document.getElementById("save-next-btn").addEventListener("click", () => {
  if (userAnswers[currentIndex] !== null) {
    boxStatus[currentIndex] = "green";
  } else {
    boxStatus[currentIndex] = "yellow";
  }
  updatePaletteColors();
  if (currentIndex < examQuestions.length - 1) {
    renderQuestion(currentIndex + 1);
  }
});

// Skip Question -> Marks Box RED
document.getElementById("skip-btn").addEventListener("click", () => {
  userAnswers[currentIndex] = null;
  boxStatus[currentIndex] = "red";
  updatePaletteColors();
  if (currentIndex < examQuestions.length - 1) {
    renderQuestion(currentIndex + 1);
  }
});

// Previous Question
document.getElementById("prev-btn").addEventListener("click", () => {
  if (currentIndex > 0) renderQuestion(currentIndex - 1);
});

// Countdown Timer
function startTimer() {
  const timerEl = document.getElementById("countdown-timer");
  timerInterval = setInterval(() => {
    timeLeftSeconds--;
    const mins = Math.floor(timeLeftSeconds / 60);
    const secs = timeLeftSeconds % 60;
    timerEl.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    if (timeLeftSeconds <= 300) timerEl.style.color = "#ef4444"; // Red warning under 5 mins
    if (timeLeftSeconds <= 0) {
      clearInterval(timerInterval);
      submitExam(true);
    }
  }, 1000);
}

// Final Submit
document.getElementById("final-submit-btn").addEventListener("click", () => {
  if (confirm("Are you sure you want to submit your final exam?")) {
    submitExam(false);
  }
});

async function submitExam(autoSubmitted) {
  clearInterval(timerInterval);
  let score = 0;

  // Har question ka detailed response record banayein
  const answerSheet = examQuestions.map((q, idx) => {
    const selectedIdx = userAnswers[idx];
    const isCorrect = selectedIdx === q.correct;
    if (isCorrect) score++;

    return {
      qNo: q.id || idx + 1,
      questionEn: q.en,
      selectedIndex: selectedIdx,
      selectedLabel: selectedIdx !== null ? q.options[selectedIdx].label : "Skipped/None",
      selectedText: selectedIdx !== null ? q.options[selectedIdx].text : "Not Answered",
      correctIndex: q.correct,
      correctLabel: q.options[q.correct].label,
      correctText: q.options[q.correct].text,
      isCorrect: isCorrect
    };
  });

  await updateDoc(doc(db, "students", aadhaar), {
    examCompleted: true,
    score: score,
    answerSheet: answerSheet, // Student ke saare answers yahan save honge
    submittedAt: new Date().toISOString()
  });

  sessionStorage.removeItem("activeStudentAadhaar");
  alert(`${autoSubmitted ? "Time is up! " : ""}Exam Submitted Successfully.\nYour Score: ${score} / ${examQuestions.length}`);
  window.location.href = "index.html";
}

initPortal();
