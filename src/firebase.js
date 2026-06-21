import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD_G2fjMqMbmVOvaAcv2pZ7w_BpatedMnE",
  authDomain: "project1-beed9.firebaseapp.com",
  databaseURL: "https://project1-beed9-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "project1-beed9",
  storageBucket: "project1-beed9.firebasestorage.app",
  messagingSenderId: "755004977434",
  appId: "1:755004977434:web:3ead9903f10ca626b4fca3",
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);