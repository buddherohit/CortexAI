// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "credexai-6466e.firebaseapp.com",
  projectId: "credexai-6466e",
  storageBucket: "credexai-6466e.firebasestorage.app",
  messagingSenderId: "1027899353095",
  appId: "1:1027899353095:web:3e6b36091624023b0fe2a2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
