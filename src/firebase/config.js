
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyBTBTymzkLcQNyzX_lJJvcmOhUtIgf0Woc",
    authDomain: "ecomercesanti.firebaseapp.com",
    projectId: "ecomercesanti",
    storageBucket: "ecomercesanti.firebasestorage.app",
    messagingSenderId: "846192660788",
    appId: "1:846192660788:web:afb8eb1b9ab051a5a5d561",
    measurementId: "G-2QYLGZQ1ZL"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export { app } 
