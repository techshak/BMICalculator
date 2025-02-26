// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCq4IF1m8RH7XF2qcboNn53L4nwwk_Zxxg",
  authDomain: "bmicalculator-90de4.firebaseapp.com",
  databaseURL: "https://bmicalculator-90de4-default-rtdb.firebaseio.com",
  projectId: "bmicalculator-90de4",
  storageBucket: "bmicalculator-90de4.firebasestorage.app",
  messagingSenderId: "452514083043",
  appId: "1:452514083043:web:9c872fc758c93e6544d5d6",
  measurementId: "G-CN0WC02ZYF"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
