 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";


   const firebaseConfig = {
    apiKey:"AIzaSyBBPi--Bd-3b0zEDiQcAe-LaUxP4VJWovw",
    authDomain: "react-prac-ab717.firebaseapp.com",
    projectId: "react-prac-ab717",
    storageBucket: "react-prac-ab717.firebasestorage.app",
    messagingSenderId: "541301973444",
    appId: "1:541301973444:web:a519f6e1aaa1006e9f4491",
    measurementId: "G-7MXD9VLW16"
  };

  const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Only export auth
export { auth,db };


  import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updatePassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-analytics.js";

 

  // const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  // const auth = getAuth();


export {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updatePassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider};



