import {
  initializeApp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";


import {
  getAuth
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";


import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


const firebaseConfig = {

  apiKey: "AIzaSyCC2zHdN7ffnLpKnhvF-CfmrDACckp0ehY",

  authDomain: "incluai-9318f.firebaseapp.com",

  projectId: "incluai-9318f",

  storageBucket: "incluai-9318f.firebasestorage.app",

  messagingSenderId: "1026019971486",

  appId: "1:1026019971486:web:298f0aa03ab168ab2c068f"

};


const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);

export const db = getFirestore(app);