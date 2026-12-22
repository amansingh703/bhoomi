// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCMY0OYdcDiqYraqy869oa3tSwBTBHSFJc",
  authDomain: "farmconnect-d91dd.firebaseapp.com",
  projectId: "farmconnect-d91dd",
  storageBucket: "farmconnect-d91dd.firebasestorage.app",
  messagingSenderId: "948581912897",
  appId: "1:948581912897:web:dff17243799200fd7a51c0",
  measurementId: "G-H1GTQ6W26N"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();

export const db = getFirestore(app);

export default app;