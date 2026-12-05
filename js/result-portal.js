// js/result-portal.js
import { db } from "./firebase-config.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

let currentStudent = null;

// 1. Lookup Student Result
document.getElementById("result-lookup-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = document.getElementById("lookup-msg");
  const aadhaar = document.getElementById("res-aadhaar").value.trim();
  const dob = document.getElementById("res-dob").value;

  msg.textContent = "Searching record...";
  msg.style.color = "#2563eb";

  try {
    const snap = await getDoc(doc(db, "students", aadhaar));
    if (!snap.exists()) {
      msg.textContent = "Aadhaar number not found.";
      msg.style.color = "red";
      return;
    }

    const student = snap.data();
    if (student.dob !== dob) {
      msg.textContent = "Date of Birth does not match.";
      msg.style.color = "red";
      return;
    }

    if (!student.examCompleted) {
      msg.textContent = "Result not available yet. Exam has not been completed.";
      msg.style.color = "#d97706";
      return;
    }

    currentStudent = student;
    renderResultScreen(student);
  } catch (err) {
    msg.textContent = "Error: " + err.message;
    msg.style.color = "red";
  }
});

// 2. Display Student Profile, Score & Answers on Screen
function renderResultScreen(s) {
  document.getElementById("verify-box").classList.add("hidden");
  document.getElementById("result-view").classList.remove("hidden");

  document.getElementById("view-photo").src = s.photo || "";
  document.getElementById("view-name").textContent = s.name || "";
  document.getElementById("view-father").textContent = s.fatherName || "";
  document.getElementById("view-aadhaar").textContent = s.aadhaar || "";
  document.getElementById("view-dob").textContent = s.dob || "";
  document.getElementById("view-course").textContent = s.course || "";
  document.getElementById("view-exam").textContent = s.assignedExam || s.course || "";

  const sheet = Array.isArray(s.answerSheet) ? s.answerSheet : [];
  const total = sheet.length || 100;
  const score = Number(s.score ?? 0);
  const correct = sheet.filter((q) => q.isCorrect).length || score;
  const skipped = sheet.filter((q) => q.selectedIndex === null).length;
  const wrong = sheet.length ? total - correct - skipped : 0;

  document.getElementById("view-score").textContent = `${score} / ${total}`;
  document.getElementById("view-summary").textContent = sheet.length
    ? `Correct: ${correct} | Wrong: ${wrong} | Skipped: ${skipped}`
    : "Score recorded";

  const tbody = document.getElementById("view-answers-body");
  tbody.innerHTML = "";

  if (sheet.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:18px;">Detailed question answers were not stored for this exam attempt.</td></tr>`;
    return;
  }

  sheet.forEach((item) => {
    const tr = document.createElement("tr");
    const statusClass = item.selectedIndex === null ? "ans-skip" : item.isCorrect ? "ans-correct" : "ans-wrong";
    const statusText = item.selectedIndex === null ? "Skipped" : item.isCorrect ? "Correct" : "Wrong";

    tr.innerHTML = `
      <td>${item.qNo}</td>
      <td>${item.questionEn || ""}</td>
      <td><strong>(${item.selectedLabel})</strong> ${item.selectedText}</td>
      <td><strong>(${item.correctLabel})</strong> ${item.correctText}</td>
      <td class="${statusClass}">${statusText}</td>
    `;
    tbody.appendChild(tr);
  });
}

// 3. Generate PDF (Top: Photo + Student Details -> Result -> All Answers)
document.getElementById("download-pdf-btn").addEventListener("click", () => {
  if (!currentStudent) return;
  const s = currentStudent;
  const { jsPDF } = window.jspdf;
  const docPdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
  const pageWidth = docPdf.internal.pageSize.getWidth();

  // Top Header
  docPdf.setFillColor(30, 41, 59);
  docPdf.rect(0, 0, pageWidth, 56, "F");
  docPdf.setTextColor(255, 255, 255);
  docPdf.setFontSize(15);
  docPdf.setFont("helvetica", "bold");
  docPdf.text("EXAMINATION SCORECARD & ANSWER SHEET", pageWidth / 2, 35, { align: "center" });

  // Student Details & Photo Card
  docPdf.setDrawColor(203, 213, 225);
  docPdf.setFillColor(248, 250, 252);
  docPdf.roundedRect(36, 72, pageWidth - 72, 118, 6, 6, "FD");

  if (s.photo && s.photo.startsWith("data:image")) {
    try {
      const fmt = s.photo.includes("image/png") ? "PNG" : "JPEG";
      docPdf.addImage(s.photo, fmt, pageWidth - 134, 82, 82, 96);
      docPdf.setDrawColor(37, 99, 235);
      docPdf.rect(pageWidth - 134, 82, 82, 96);
    } catch (e) {
      console.warn("Image skipped in PDF:", e);
    }
  }

  docPdf.setTextColor(15, 23, 42);
  docPdf.setFontSize(11);
  let y = 94;
  const rows = [
    ["Student Name:", s.name || "-"],
    ["Father's Name:", s.fatherName || "-"],
    ["Aadhaar Number:", s.aadhaar || "-"],
    ["Date of Birth:", `${s.dob || "-"}   |   Mobile: ${s.mobile || "-"}`],
    ["Course / Exam:", `${s.course || "-"} (${s.assignedExam || s.course || "-"})`]
  ];

  rows.forEach(([label, val]) => {
    docPdf.setFont("helvetica", "bold");
    docPdf.text(label, 50, y);
    docPdf.setFont("helvetica", "normal");
    docPdf.text(String(val), 155, y);
    y += 18;
  });

  // Result Box
  const sheet = Array.isArray(s.answerSheet) ? s.answerSheet : [];
  const totalQ = sheet.length || 100;
  const score = Number(s.score ?? 0);
  const correctCount = sheet.filter((q) => q.isCorrect).length || score;
  const skippedCount = sheet.filter((q) => q.selectedIndex === null).length;
  const wrongCount = sheet.length ? totalQ - correctCount - skippedCount : 0;
  const pct = ((score / totalQ) * 100).toFixed(1);
  const passed = Number(pct) >= 40;

  docPdf.setFillColor(239, 246, 255);
  docPdf.setDrawColor(147, 197, 253);
  docPdf.roundedRect(36, 202, pageWidth - 72, 54, 6, 6, "FD");

  docPdf.setFontSize(10.5);
  docPdf.setFont("helvetica", "bold");
  docPdf.setTextColor(30, 58, 138);
  docPdf.text(`Total Questions: ${totalQ}`, 50, 223);
  docPdf.text(`Correct: ${correctCount}`, 185, 223);
  docPdf.text(`Wrong: ${wrongCount}`, 275, 223);
  docPdf.text(`Skipped: ${skippedCount}`, 365, 223);

  docPdf.setFontSize(12);
  docPdf.setTextColor(15, 23, 42);
  docPdf.text(`Final Score: ${score} / ${totalQ} (${pct}%)`, 50, 244);

  docPdf.setTextColor(passed ? 22 : 185, passed ? 101 : 28, passed ? 52 : 28);
  docPdf.text(`Result: ${passed ? "PASS" : "FAIL"}`, 365, 244);

  // Question & Answer Table
  if (sheet.length > 0) {
    docPdf.autoTable({
      startY: 270,
      margin: { left: 36, right: 36 },
      head: [["Q#", "Question", "Student Answer", "Correct Answer", "Status"]],
      body: sheet.map((item) => [
        item.qNo,
        item.questionEn || "",
        `(${item.selectedLabel}) ${item.selectedText}`,
        `(${item.correctLabel}) ${item.correctText}`,
        item.selectedIndex === null ? "Skipped" : item.isCorrect ? "Correct" : "Wrong"
      ]),
      styles: { fontSize: 8.5, cellPadding: 4.5, valign: "middle" },
      headStyles: { fillColor: [30, 41, 59], textColor: 255, fontStyle: "bold" },
      columnStyles: {
        0: { cellWidth: 28, halign: "center" },
        1: { cellWidth: 215 },
        2: { cellWidth: 110 },
        3: { cellWidth: 110 },
        4: { cellWidth: 60, halign: "center", fontStyle: "bold" }
      },
      didParseCell: (data) => {
        if (data.section === "body" && data.column.index === 4) {
          if (data.cell.raw === "Correct") {
            data.cell.styles.fillColor = [220, 252, 231];
            data.cell.styles.textColor = [22, 101, 52];
          } else if (data.cell.raw === "Wrong") {
            data.cell.styles.fillColor = [254, 226, 226];
            data.cell.styles.textColor = [153, 27, 27];
          } else {
            data.cell.styles.fillColor = [254, 249, 195];
            data.cell.styles.textColor = [133, 77, 14];
          }
        }
      }
    });
  }

  const fileName = `${(s.name || "Student").replace(/\s+/g, "_")}_Scorecard.pdf`;
  docPdf.save(fileName);
});