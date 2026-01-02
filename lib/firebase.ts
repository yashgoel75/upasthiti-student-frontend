import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyA2vLSRtS-TF2K1eK5-7Fr-jx9J0nDqmCU",
  authDomain: "upasthiti-student.firebaseapp.com",
  projectId: "upasthiti-student",
  storageBucket: "upasthiti-student.firebasestorage.app",
  messagingSenderId: "816837463305",
  appId: "1:816837463305:web:86eeac3c6d2d84c92917d8",
  measurementId: "G-HRXE00F09W"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {auth}