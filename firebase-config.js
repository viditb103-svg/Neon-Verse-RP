// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyABVrUP9fIaDvCCYUH3-a7GYyNeRoClKeQ",
  authDomain: "neon-verse-rp.firebaseapp.com",
  databaseURL: "https://neon-verse-rp-default-rtdb.firebaseio.com",
  projectId: "neon-verse-rp",
  storageBucket: "neon-verse-rp.firebasestorage.app",
  messagingSenderId: "771176601728",
  appId: "1:771176601728:web:d6b074c471cce369386e65",
  measurementId: "G-9MKKL6PMDR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };