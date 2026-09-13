// firebase-config.js
const firebaseConfig = {
  apiKey: "AIzaSyAh9BP6zOSJKV7yndfDb3Jdol1PgspeLnQ",
  authDomain: "cantora-karina.firebaseapp.com",
  projectId: "cantora-karina",
  storageBucket: "cantora-karina.firebasestorage.app",
  messagingSenderId: "535028089570",
  appId: "1:535028089570:web:d769bfe4790ae9584954bb",
  measurementId: "G-0ENDT93NZC"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();