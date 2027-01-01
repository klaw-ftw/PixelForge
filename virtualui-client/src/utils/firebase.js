import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "pixelforge-45d64.firebaseapp.com",
  projectId: "pixelforge-45d64",
  storageBucket: "pixelforge-45d64.firebasestorage.app",
  messagingSenderId: "1028917585407",
  appId: "1:1028917585407:web:b558e03d1dff312d0773ca"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth()

const provider = new GoogleAuthProvider()

export { auth , provider}