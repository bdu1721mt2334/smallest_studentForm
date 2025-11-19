import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyDNEUI0s7_9KFhaNskY9obFzirMayykNAQ",
  authDomain: "studentlogin-e6b03.firebaseapp.com",
  projectId: "studentlogin-e6b03",
  storageBucket: "studentlogin-e6b03.firebasestorage.app",
  messagingSenderId: "134495035216",
  appId: "1:134495035216:web:99784835ccbfaea3579655",
  measurementId: "G-CF556QBKQK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

export default auth