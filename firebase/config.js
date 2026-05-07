import Constants from "expo-constants";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const extra = Constants.expoConfig.extra;

const firebaseConfig = {
  apiKey: "AIzaSyB3VXzorJ822NduR_srpkX5nrhXT5HXQxI",
  authDomain: "task-planner-app-532b7.firebaseapp.com",
  projectId: "task-planner-app-532b7",
  storageBucket: "task-planner-app-532b7.firebasestorage.app",
  messagingSenderId: "130372736327",
  appId: "1:130372736327:web:38c958ff8d16214eb0e862",
  measurementId: "G-HZSKY1T6RL"
};

const app = initializeApp(firebaseConfig);

console.log("EXPO EXTRA:", Constants.expoConfig?.extra);

export const auth = getAuth(app);
