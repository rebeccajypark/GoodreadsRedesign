// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCFiTjaX6Ip6UaQ_6ymK422PCeVIBrx3tg",
    authDomain: "goodreads-redesign.firebaseapp.com",
    projectId: "goodreads-redesign",
    storageBucket: "goodreads-redesign.firebasestorage.app",
    messagingSenderId: "764108502525",
    appId: "1:764108502525:web:288980e538104120c1d594",
    measurementId: "G-DE0CY4H7KJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
connectFirestoreEmulator(auth, '127.0.0.1', 5173);