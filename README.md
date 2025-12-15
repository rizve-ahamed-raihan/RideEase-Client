"# RideEase" 

//firebase 

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC5oEgxdTteta1ExdJoKxzZ9ma3IsITZ2U",
  authDomain: "rideease-9cf1a.firebaseapp.com",
  projectId: "rideease-9cf1a",
  storageBucket: "rideease-9cf1a.firebasestorage.app",
  messagingSenderId: "693422323420",
  appId: "1:693422323420:web:61bf9f2f2df0af4ce6e619",
  measurementId: "G-4C0RL1MV0R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);



.env file
VITE_FIREBASE_API_KEY=AIzaSyC5oEgxdTteta1ExdJoKxzZ9ma3IsITZ2U
VITE_FIREBASE_AUTH_DOMAIN=rideease-9cf1a.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=rideease-9cf1a
VITE_FIREBASE_STORAGE_BUCKET=rideease-9cf1a.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=693422323420
VITE_FIREBASE_APP_ID=1:693422323420:web:61bf9f2f2df0af4ce6e619
