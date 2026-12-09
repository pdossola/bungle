// BUNGLE scoreboard - Firebase settings.
// Paste the Firebase web app setup snippet (the code block that contains
// "const firebaseConfig = { ... }") in place of the PASTE line below, then commit.
window.BUNGLE_FIREBASE = (function (s) {
  var m = s.match(/firebaseConfig\s*=\s*(\{[\s\S]*?\})\s*;?/);
  if (!m) return null;
  var c = Function('return ' + m[1])();
  if (c && !c.databaseURL && c.projectId) c.databaseURL = 'https://' + c.projectId + '-default-rtdb.firebaseio.com';
  return c;
})(String.raw`
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAH4DLjhe9TatZp1a4_Lk1X7PIQls1FFKg",
  authDomain: "bungle-scoreboard.firebaseapp.com",
  databaseURL: "https://bungle-scoreboard-default-rtdb.firebaseio.com",
  projectId: "bungle-scoreboard",
  storageBucket: "bungle-scoreboard.firebasestorage.app",
  messagingSenderId: "183279601814",
  appId: "1:183279601814:web:e4a7e591d4bab865ea5ab7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
`);
