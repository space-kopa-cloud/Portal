import { db } from "./firebase-config.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

let base64Photo = "";

// Validate Photo < 200 KB
document.getElementById("reg-photo").addEventListener("change", function (e) {
  const file = e.target.files[0];
  const info = document.getElementById("photo-size-info");
  if (!file) return;

  const sizeKB = (file.size / 1024).toFixed(1);
  if (file.size > 200 * 1024) {
    info.textContent = `Error: File is ${sizeKB} KB. Must be under 200 KB!`;
    info.style.color = "red";
    e.target.value = "";
    base64Photo = "";
    return;
  }

  info.textContent = `Valid photo (${sizeKB} KB)`;
  info.style.color = "green";

  const reader = new FileReader();
  reader.onload = () => { base64Photo = reader.result; };
  reader.readAsDataURL(file);
});

// Handle Registration
document.getElementById("register-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = document.getElementById("reg-msg");
  const aadhaar = document.getElementById("reg-aadhaar").value.trim();

  if (!base64Photo) {
    msg.textContent = "Please upload a valid photo under 200 KB.";
    msg.style.color = "red";
    return;
  }

  msg.textContent = "Submitting registration...";
  try {
    const existing = await getDoc(doc(db, "students", aadhaar));
    if (existing.exists()) {
      msg.textContent = "This Aadhaar number is already registered.";
      msg.style.color = "red";
      return;
    }

    await setDoc(doc(db, "students", aadhaar), {
      name: document.getElementById("reg-name").value.trim(),
      fatherName: document.getElementById("reg-father").value.trim(),
      dob: document.getElementById("reg-dob").value,
      aadhaar: aadhaar,
      mobile: document.getElementById("reg-mobile").value.trim(),
      course: document.getElementById("reg-course").value,
      photo: base64Photo,
      status: "pending",         // 'pending' | 'approved' | 'rejected'
      assignedExam: "",          // Admin sets this (e.g., 'Tally', 'ADCA')
      examCompleted: false,
      score: null,
      createdAt: new Date().toISOString()
    });

    msg.textContent = "Registration submitted! Please wait for Admin approval before logging in.";
    msg.style.color = "green";
    e.target.reset();
    base64Photo = "";
  } catch (err) {
    msg.textContent = "Error: " + err.message;
    msg.style.color = "red";
  }
});

// Handle Login
document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = document.getElementById("login-msg");
  const aadhaar = document.getElementById("login-aadhaar").value.trim();
  const dob = document.getElementById("login-dob").value;

  msg.textContent = "Checking credentials...";
  try {
    const snap = await getDoc(doc(db, "students", aadhaar));
    if (!snap.exists()) {
      msg.textContent = "No student found with this Aadhaar number.";
      msg.style.color = "red";
      return;
    }

    const student = snap.data();
    if (student.dob !== dob) {
      msg.textContent = "Date of Birth does not match.";
      msg.style.color = "red";
      return;
    }

    if (student.status !== "approved") {
      msg.textContent = `Account status is '${student.status.toUpperCase()}'. Wait for Admin approval.`;
      msg.style.color = "#d97706";
      return;
    }

    if (!student.assignedExam) {
      msg.textContent = "Approved, but Admin has not unlocked any exam for you yet.";
      msg.style.color = "#d97706";
      return;
    }

    if (student.examCompleted) {
      msg.textContent = `You have already completed your exam. Score: ${student.score}/100`;
      msg.style.color = "blue";
      return;
    }

    // Store session and redirect to exam portal
    sessionStorage.setItem("activeStudentAadhaar", aadhaar);
    window.location.href = "exam.html";
  } catch (err) {
    msg.textContent = "Login failed: " + err.message;
    msg.style.color = "red";
  }
});