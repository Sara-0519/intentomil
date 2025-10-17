import { initializeApp } from "firebase/app";
import { getFirestore , initializeFirestore, persistentLocalCache} from "firebase/firestore";
import { getAuth } from "firebase/auth"; //Autenticar con la cuenta de google, cosa que no se va utilizar en el proyecto
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCfOVwPaugEA3XxROV-JLc4WPWyrAJ6EUs",
  authDomain: "perfiles-fe926.firebaseapp.com",
  projectId: "perfiles-fe926",
  storageBucket: "perfiles-fe926.firebasestorage.app",
  messagingSenderId: "793592539523",
  appId: "1:793592539523:web:4f32167662e970bcef2eb6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const storage = getStorage(app)