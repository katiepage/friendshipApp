import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDyC2sXYsCEiNFd30MRJRuqgT2SpSV3nXc",
  authDomain: "octoberfriends-f6b84.firebaseapp.com",
  projectId: "octoberfriends-f6b84",
  storageBucket: "octoberfriends-f6b84.appspot.com", // ✅ fixed
  messagingSenderId: "705320807477",
  appId: "1:705320807477:web:41d164d30623756ff8557c"
};

export const firebaseApp = initializeApp(firebaseConfig);
