// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDF71053Ucd4Szbs_wvg5xALeaxv8kl_r0",
  authDomain: "muna-b4f5f.firebaseapp.com",
  projectId: "muna-b4f5f",
  storageBucket: "muna-b4f5f.appspot.com",
  messagingSenderId: "250817737595",
  appId: "1:250817737595:web:383027f6098e0c148843de",
  measurementId: "G-J12KRQXF6R"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
