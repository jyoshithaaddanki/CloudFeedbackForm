import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyA5S7i00fH4d2rA7wdcgu5nB1PmOXUnZW8",
  authDomain: "cloudfeedbackform.firebaseapp.com",
  databaseURL: "https://cloudfeedbackform-default-rtdb.firebaseio.com",
  projectId: "cloudfeedbackform",
  storageBucket: "cloudfeedbackform.firebasestorage.app",
  messagingSenderId: "610507163178",
  appId: "1:610507163178:web:329a7f1e84d83641716553"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const form = document.getElementById("contactForm");
const status = document.getElementById("status");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const rating = document.getElementById("rating").value;
    const feedback = document.getElementById("feedback").value;

    push(ref(database, "messages"), {
        name: name,
        email: email,
        rating: rating,
        feedback: feedback
    })
    .then(() => {
        status.innerHTML = "✅ Feedback submitted successfully!";
        form.reset();
    })
    .catch((error) => {
        status.innerHTML = "❌ Error: " + error.message;
    });
});