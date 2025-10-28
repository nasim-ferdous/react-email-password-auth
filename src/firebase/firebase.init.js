// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBWd7BjWJOgR3L2iai4RPwGPE8jc25xl38",
  authDomain: "email-password-auth-82161.firebaseapp.com",
  projectId: "email-password-auth-82161",
  storageBucket: "email-password-auth-82161.firebasestorage.app",
  messagingSenderId: "357756826611",
  appId: "1:357756826611:web:4d1f7f737622c7e5c19886",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
