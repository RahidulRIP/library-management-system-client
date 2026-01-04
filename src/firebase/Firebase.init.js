// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCR4GOMiCQq_dM5x9KZv484npf_5qTq-ok",
  authDomain: "library-management-syste-f8ad9.firebaseapp.com",
  projectId: "library-management-syste-f8ad9",
  storageBucket: "library-management-syste-f8ad9.firebasestorage.app",
  messagingSenderId: "125210226186",
  appId: "1:125210226186:web:de47e4cbf7efbd260379f3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);