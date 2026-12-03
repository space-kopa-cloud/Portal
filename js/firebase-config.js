// js/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
            apiKey: "AIzaSyCm-vfaSlLOdMN3-RAlY51NVMNsxpJ3YRk",
            authDomain: "school-cloud-portal.firebaseapp.com",
            projectId: "school-cloud-portal",
            storageBucket: "school-cloud-portal.firebasestorage.app",
            messagingSenderId: "784294397359",
            appId: "1:784294397359:web:8f53a151c55c22dc8e36b5"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
