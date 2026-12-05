// js/records-manager.js
import { db } from "./firebase-config.js";
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const ADMIN_SECRET = "admin123"; // Match your admin password
let allStudents = [];
let filteredStudents = [];

// 1. Admin Login Check
document.getElementById("records-login-btn").addEventListener("click", () => {
  const pass = document.getElementById("records-pass").value;
  if (pass === ADMIN_SECRET) {
    document.getElementById("records-login-box").classList.add("hidden");
    document.getElementById("records-dashboard").classList.remove("hidden");
    subscribeToStudents();
  } else {
    alert("Incorrect Admin Password");
  }
});

// 2. Real-time Firestore Listener
function subscribeToStudents() {
  onSnapshot(collection(db, "students"), (snapshot) => {
    allStudents = [];
    snapshot.forEach((docSnap) => {
      allStudents.push(docSnap.data());
    });
    applyFilters();
  });
}

// 3. Search & Filter Logic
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

// 4. Render Table Rows
function renderTable(list) {
  const tbody = document.getElementById("records-table-body");
  tbody.innerHTML = "";

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="11" style="text-align:center; padding:20px;">No matching student records found.</td></tr>`;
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
      <td>${s.assignedExam || "Locked"}</td>
      <td><strong>${scoreDisplay}</strong></td>
      <td>
        <button class="btn-edit" onclick="openEditModal('${s.aadhaar}')">Edit</button>
        <button class="btn-del" onclick="deleteStudent('${s.aadhaar}', '${(s.name || "").replace(/'/g, "")}')">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// 5. Open & Populate Edit Modal
window.openEditModal = (aadhaar) => {
  const s = allStudents.find((item) => item.aadhaar === aadhaar);
  if (!s) return;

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

// 6. Save Edited Student Details to Firestore
document.getElementById("edit-student-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const aadhaar = document.getElementById("edit-aadhaar-id").value;
  const rawScore = document.getElementById("edit-score").value.trim();
  const hasScore = rawScore !== "";

  try {
    await updateDoc(doc(db, "students", aadhaar), {
      name: document.getElementById("edit-name").value.trim(),
      fatherName: document.getElementById("edit-father").value.trim(),
      dob: document.getElementById("edit-dob").value,
      mobile: document.getElementById("edit-mobile").value.trim(),
      course: document.getElementById("edit-course").value,
      status: document.getElementById("edit-status").value,
      assignedExam: document.getElementById("edit-assigned-exam").value,
      examCompleted: hasScore,
      score: hasScore ? Number(rawScore) : null
    });

    document.getElementById("edit-modal").classList.add("hidden");
    alert("Student record updated successfully!");
  } catch (err) {
    alert("Failed to update record: " + err.message);
  }
});

// 7. Delete Student Record
window.deleteStudent = async (aadhaar, name) => {
  if (!confirm(`Permanently delete record for ${name} (Aadhaar: ${aadhaar})?`)) return;
  try {
    await deleteDoc(doc(db, "students", aadhaar));
  } catch (err) {
    alert("Error deleting record: " + err.message);
  }
};

// 8. Export Filtered Records to Excel (.xlsx)
document.getElementById("export-excel-btn").addEventListener("click", () => {
  if (filteredStudents.length === 0) {
    alert("No records available to export.");
    return;
  }

  const rows = filteredStudents.map((s, index) => ({
    "Sr. No.": index + 1,
    "Student Name": s.name || "",
    "Father's Name": s.fatherName || "",
    "Aadhaar Number": s.aadhaar || "",
    "Date of Birth": s.dob || "",
    "Mobile": s.mobile || "",
    "Applied Course": s.course || "",
    "Approval Status": (s.status || "pending").toUpperCase(),
    "Assigned Exam": s.assignedExam || "Not Assigned",
    "Exam Status": s.examCompleted ? "Completed" : "Not Taken",
    "Score (Out of 100)": s.examCompleted && s.score !== null ? s.score : "-"
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Student_Records");

  const today = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(workbook, `Exam_Portal_Records_${today}.xlsx`);
});

// 9. Export Filtered Records to PDF (.pdf)
document.getElementById("export-pdf-btn").addEventListener("click", () => {
  if (filteredStudents.length === 0) {
    alert("No records available to export.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const docPdf = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });

  docPdf.setFontSize(16);
  docPdf.text("Student Registration & Examination Report", 40, 40);
  docPdf.setFontSize(10);
  docPdf.text(`Generated on: ${new Date().toLocaleString()} | Total Records: ${filteredStudents.length}`, 40, 58);

  const tableColumns = [
    "Sr.",
    "Student Name",
    "Father's Name",
    "Aadhaar No",
    "DOB",
    "Mobile",
    "Course",
    "Status",
    "Assigned Exam",
    "Score"
  ];

  const tableRows = filteredStudents.map((s, idx) => [
    idx + 1,
    s.name || "",
    s.fatherName || "",
    s.aadhaar || "",
    s.dob || "",
    s.mobile || "",
    s.course || "",
    (s.status || "pending").toUpperCase(),
    s.assignedExam || "Locked",
    s.examCompleted && s.score !== null ? `${s.score}/100` : "-"
  ]);

  docPdf.autoTable({
    head: [tableColumns],
    body: tableRows,
    startY: 72,
    styles: { fontSize: 8.5, cellPadding: 5 },
    headStyles: { fillColor: [30, 41, 59] }
  });

  const today = new Date().toISOString().slice(0, 10);
  docPdf.save(`Exam_Portal_Records_${today}.pdf`);
});