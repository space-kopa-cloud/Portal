// js/records-manager.js
import { db } from "./firebase-config.js";
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const ADMIN_SECRET = "admin123";
let allStudents = [];
let filteredStudents = [];
let updatedBase64Photo = null;

// Admin Login
document.getElementById("records-login-btn").addEventListener("click", () => {
  if (document.getElementById("records-pass").value === ADMIN_SECRET) {
    document.getElementById("records-login-box").classList.add("hidden");
    document.getElementById("records-dashboard").classList.remove("hidden");
    subscribeToStudents();
  } else {
    alert("Incorrect Admin Password");
  }
});

// Real-time Listener
function subscribeToStudents() {
  onSnapshot(collection(db, "students"), (snapshot) => {
    allStudents = [];
    snapshot.forEach((docSnap) => allStudents.push(docSnap.data()));
    applyFilters();
  });
}

// Search & Filter
function applyFilters() {
  const query = document.getElementById("search-input").value.trim().toLowerCase();
  const courseFilter = document.getElementById("filter-course").value;
  const statusFilter = document.getElementById("filter-status").value;

  filteredStudents = allStudents.filter((s) => {
    const matchesQuery =
      !query ||
      (s.name && s.name.toLowerCase().includes(query)) ||
      (s.aadhaar && s.aadhaar.includes(query)) ||
      (s.mobile && s.mobile.includes(query));
    const matchesCourse = !courseFilter || s.course === courseFilter;
    const matchesStatus = !statusFilter || s.status === statusFilter;
    return matchesQuery && matchesCourse && matchesStatus;
  });

  renderTable(filteredStudents);
}

document.getElementById("search-input").addEventListener("input", applyFilters);
document.getElementById("filter-course").addEventListener("change", applyFilters);
document.getElementById("filter-status").addEventListener("change", applyFilters);

// Render Table
function renderTable(list) {
  const tbody = document.getElementById("records-table-body");
  tbody.innerHTML = "";

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="10" style="text-align:center; padding:20px;">No records found.</td></tr>`;
    return;
  }

  list.forEach((s) => {
    const tr = document.createElement("tr");
    const scoreDisplay = s.examCompleted && s.score !== null ? `${s.score}/100` : "Pending";

    tr.innerHTML = `
      <td><img src="${s.photo || ""}" class="thumb-photo" alt="Photo" /></td>
      <td><strong>${s.name || ""}</strong></td>
      <td>${s.fatherName || ""}</td>
      <td>${s.aadhaar || ""}</td>
      <td>${s.dob || ""}</td>
      <td>${s.mobile || ""}</td>
      <td><span class="badge">${s.course || ""}</span></td>
      <td>${(s.status || "pending").toUpperCase()}</td>
      <td><strong>${scoreDisplay}</strong></td>
      <td>
        <button class="btn-edit" onclick="openEditModal('${s.aadhaar}')">Edit</button>
        ${s.examCompleted ? `<button class="btn-ans" onclick="viewAnswers('${s.aadhaar}')">Answers</button>` : ""}
        <button class="btn-del" onclick="deleteStudent('${s.aadhaar}', '${(s.name || "").replace(/'/g, "")}')">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Handle New Photo Selection inside Edit Modal (< 200 KB)
document.getElementById("edit-photo-input").addEventListener("change", function (e) {
  const file = e.target.files[0];
  const info = document.getElementById("edit-photo-info");
  if (!file) return;

  const sizeKB = (file.size / 1024).toFixed(1);
  if (file.size > 200 * 1024) {
    info.textContent = `Error: Photo is ${sizeKB} KB. Must be under 200 KB!`;
    info.style.color = "red";
    e.target.value = "";
    updatedBase64Photo = null;
    return;
  }

  info.textContent = `New photo ready (${sizeKB} KB)`;
  info.style.color = "green";

  const reader = new FileReader();
  reader.onload = () => {
    updatedBase64Photo = reader.result;
    document.getElementById("edit-photo-preview").src = updatedBase64Photo;
  };
  reader.readAsDataURL(file);
});

// Open Edit Modal
window.openEditModal = (aadhaar) => {
  const s = allStudents.find((item) => item.aadhaar === aadhaar);
  if (!s) return;

  updatedBase64Photo = null;
  document.getElementById("edit-photo-input").value = "";
  document.getElementById("edit-photo-info").textContent = "";
  document.getElementById("edit-photo-preview").src = s.photo || "";

  document.getElementById("edit-aadhaar-id").value = s.aadhaar;
  document.getElementById("edit-name").value = s.name || "";
  document.getElementById("edit-father").value = s.fatherName || "";
  document.getElementById("edit-dob").value = s.dob || "";
  document.getElementById("edit-mobile").value = s.mobile || "";
  document.getElementById("edit-course").value = s.course || "Tally";
  document.getElementById("edit-status").value = s.status || "pending";
  document.getElementById("edit-assigned-exam").value = s.assignedExam || "";
  document.getElementById("edit-score").value = s.examCompleted && s.score !== null ? s.score : "";

  document.getElementById("edit-modal").classList.remove("hidden");
};

document.getElementById("close-modal-btn").addEventListener("click", () => {
  document.getElementById("edit-modal").classList.add("hidden");
});

// Save Edited Details + Photo
document.getElementById("edit-student-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const aadhaar = document.getElementById("edit-aadhaar-id").value;
  const rawScore = document.getElementById("edit-score").value.trim();
  const hasScore = rawScore !== "";

  const updatePayload = {
    name: document.getElementById("edit-name").value.trim(),
    fatherName: document.getElementById("edit-father").value.trim(),
    dob: document.getElementById("edit-dob").value,
    mobile: document.getElementById("edit-mobile").value.trim(),
    course: document.getElementById("edit-course").value,
    status: document.getElementById("edit-status").value,
    assignedExam: document.getElementById("edit-assigned-exam").value,
    examCompleted: hasScore,
    score: hasScore ? Number(rawScore) : null
  };

  // Agar nayi photo select ki gayi hai to hi photo field update karein
  if (updatedBase64Photo) {
    updatePayload.photo = updatedBase64Photo;
  }

  try {
    await updateDoc(doc(db, "students", aadhaar), updatePayload);
    document.getElementById("edit-modal").classList.add("hidden");
    alert("Student record and photo updated!");
  } catch (err) {
    alert("Failed to update: " + err.message);
  }
});

// View Student's Detailed Answer Sheet
window.viewAnswers = (aadhaar) => {
  const s = allStudents.find((item) => item.aadhaar === aadhaar);
  if (!s) return;

  document.getElementById("ans-modal-title").textContent = `${s.name} (${s.course}) - Score: ${s.score}/100`;
  const tbody = document.getElementById("answers-table-body");
  tbody.innerHTML = "";

  if (!s.answerSheet || s.answerSheet.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:16px;">Detailed answers not recorded for this older exam attempt.</td></tr>`;
  } else {
    s.answerSheet.forEach((ans) => {
      const tr = document.createElement("tr");
      const statusClass = ans.selectedIndex === null ? "ans-skip" : ans.isCorrect ? "ans-correct" : "ans-wrong";
      const statusText = ans.selectedIndex === null ? "Skipped" : ans.isCorrect ? "Correct" : "Wrong";

      tr.innerHTML = `
        <td>${ans.qNo}</td>
        <td>${ans.questionEn}</td>
        <td><strong>(${ans.selectedLabel})</strong> ${ans.selectedText}</td>
        <td><strong>(${ans.correctLabel})</strong> ${ans.correctText}</td>
        <td class="${statusClass}">${statusText}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  document.getElementById("answers-modal").classList.remove("hidden");
};

document.getElementById("close-ans-btn").addEventListener("click", () => {
  document.getElementById("answers-modal").classList.add("hidden");
});

// Delete Student
window.deleteStudent = async (aadhaar, name) => {
  if (!confirm(`Permanently delete record for ${name}?`)) return;
  await deleteDoc(doc(db, "students", aadhaar));
};

// Export Excel
document.getElementById("export-excel-btn").addEventListener("click", () => {
  if (filteredStudents.length === 0) return alert("No records to export.");
  const rows = filteredStudents.map((s, idx) => ({
    "Sr. No.": idx + 1,
    "Student Name": s.name || "",
    "Father's Name": s.fatherName || "",
    "Aadhaar Number": s.aadhaar || "",
    "DOB": s.dob || "",
    "Mobile": s.mobile || "",
    "Course": s.course || "",
    "Status": (s.status || "").toUpperCase(),
    "Score": s.examCompleted && s.score !== null ? s.score : "-"
  }));
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Students");
  XLSX.writeFile(wb, `Student_Records_${new Date().toISOString().slice(0, 10)}.xlsx`);
});

// Export PDF
document.getElementById("export-pdf-btn").addEventListener("click", () => {
  if (filteredStudents.length === 0) return alert("No records to export.");
  const { jsPDF } = window.jspdf;
  const docPdf = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
  docPdf.setFontSize(15);
  docPdf.text("Student Registration & Examination Report", 40, 40);

  docPdf.autoTable({
    head: [["Sr.", "Name", "Father's Name", "Aadhaar", "DOB", "Mobile", "Course", "Status", "Score"]],
    body: filteredStudents.map((s, i) => [
      i + 1, s.name, s.fatherName, s.aadhaar, s.dob, s.mobile, s.course,
      (s.status || "").toUpperCase(),
      s.examCompleted && s.score !== null ? `${s.score}/100` : "-"
    ]),
    startY: 60,
    styles: { fontSize: 8.5 }
  });
  docPdf.save(`Student_Records_${new Date().toISOString().slice(0, 10)}.pdf`);
});
