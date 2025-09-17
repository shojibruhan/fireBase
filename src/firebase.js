// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBc16WJ4Lcbi1QzXFv2zcdKef18p8PBrv4",
  authDomain: "testauth-6d1b3.firebaseapp.com",
  projectId: "testauth-6d1b3",
  storageBucket: "testauth-6d1b3.firebasestorage.app",
  messagingSenderId: "573452287782",
  appId: "1:573452287782:web:5e38b0f361aa386a938be7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleAutthProvider = new GoogleAuthProvider();

const registerWithEmailAndPassword = async (email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    console.log("user", user);
    return user;
  } catch (err) {
    console.error("firebase.js => register error: ", err);
    throw err;
  }
};
const logInWithEmailAndPassword = async (email, password) => {
  try {
    const response = await signInWithEmailAndPassword(auth, email, password);
    return response;
  } catch (error) {
    console.error("firebase.js => login error: ", error);
    throw error;
  }
};

const sendPasswordReset = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    console.log(email);
  } catch (error) {
    console.error("firebase.js => reset error: ", error);
    throw error;
  }
};

const signInWithGoogle = async () => {
  try {
    const res = await signInWithPopup(auth, googleAutthProvider);
    const user = res.user;
    return user;
  } catch (error) {
    console.error("firebase.js => google signIn error: ", error);
    throw error;
  }
};

export {
  auth,
  logInWithEmailAndPassword,
  registerWithEmailAndPassword,
  sendPasswordReset,
  signInWithGoogle,
};
