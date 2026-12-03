import { db } from "./firebase-config.js";
import { collection, onSnapshot, doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Change this or connect to Firebase Auth for production
const ADMIN_SECRET = "admin123";

document.getElementById("admin-login-btn").addEventListener("click", () => {
  if (document.getElementById("admin-pass").value === ADMIN_SECRET) {
    document.getElementById("admin-login-box").classList.add("hidden");
    document.getElementById("admin-dashboard").classList.remove("hidden");
    loadStudents();
  } else {
    alert("Invalid Admin Password");
  }
});

function loadStudents() {
  const tbody = document.getElementById("students-table-body");

  onSnapshot(collection(db, "students"), (snapshot) => {
    tbody.innerHTML = "";
    snapshot.forEach((docSnap) => {
      const s = docSnap.data();
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td><img src="${s.photo}" class="thumb-photo" /></td>
        <td><strong>${s.name}</strong><br><small>S/O: ${s.fatherName}</small><br><small>Mob: ${s.mobile}</small></td>
        <td>${s.aadhaar}<br><small>DOB: ${s.dob}</small></td>
        <td><span class="badge">${s.course}</span></td>
        <td>
          <select onchange="updateApproval('${s.aadhaar}', this.value)" class="status-select ${s.status}">
            <option value="pending" ${s.status === "pending" ? "selected" : ""}>Pending</option>
            <option value="approved" ${s.status === "approved" ? "selected" : ""}>Approved</option>
            <option value="rejected" ${s.status === "rejected" ? "selected" : ""}>Rejected</option>
          </select>
        </td>
        <td>
          <select onchange="assignExam('${s.aadhaar}', this.value)">
            <option value="" ${!s.assignedExam ? "selected" : ""}>-- Locked --</option>
            <option value="Tally" ${s.assignedExam === "Tally" ? "selected" : ""}>Tally Exam</option>
            <option value="ADCA" ${s.assignedExam === "ADCA" ? "selected" : ""}>ADCA Exam</option>
            <option value="DCA" ${s.assignedExam === "DCA" ? "selected" : ""}>DCA Exam</option>
            <option value="CC" ${s.assignedExam === "CC" ? "selected" : ""}>CC Exam</option>
            <option value="AdvanceExcel" ${s.assignedExam === "AdvanceExcel" ? "selected" : ""}>Advance Excel Exam</option>
          </select>
        </td>
        <td>
          ${s.examCompleted 
            ? `<strong>${s.score}/100</strong> <button onclick="resetExam('${s.aadhaar}')" class="btn-small">Re-Exam</button>` 
            : "Not Taken"}
        </td>
      `;
      tbody.appendChild(tr);
    });
  });
}

window.updateApproval = async (aadhaar, status) => {
  await updateDoc(doc(db, "students", aadhaar), { status });
};

window.assignExam = async (aadhaar, assignedExam) => {
  await updateDoc(doc(db, "students", aadhaar), { assignedExam });
};

window.resetExam = async (aadhaar) => {
  if (confirm("Allow student to retake the exam?")) {
    await updateDoc(doc(db, "students", aadhaar), { examCompleted: false, score: null });
  }
};