// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDz_uMyi7g7wmq93HZ2cw5ai8qvJpKVzAk",
  authDomain: "yourtube-958a3.firebaseapp.com",
  projectId: "yourtube-958a3",
  storageBucket: "yourtube-958a3.firebasestorage.app",
  messagingSenderId: "989130538226",
  appId: "1:989130538226:web:4b75b80dbe8d9244c5a46b",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { auth, provider };
