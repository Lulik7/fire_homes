// Import the functions you need from the SDKs you need
import { initializeApp,getApps } from "firebase/app";
import type {Auth} from "firebase/auth";
import type {FirebaseStorage} from "firebase/storage";
import {getStorage} from "firebase-admin/storage";
import {getAuth} from "firebase-admin/auth";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDumtUo_jlvh-i0CoWK4KdK5x7I_DbFjH8",
    authDomain: "fire-homes-project-7a9d2.firebaseapp.com",
    projectId: "fire-homes-project-7a9d2",
    storageBucket: "fire-homes-project-7a9d2.firebasestorage.app",
    messagingSenderId: "339643526847",
    appId: "1:339643526847:web:ddb3153dcad2b193fb200a"
};

// Initialize Firebase
const currentApps = getApps();
let auth:Auth;
let storage:FirebaseStorage;

if(!currentApps.length) {
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    storage = getStorage(app);
}else{
    const app=currentApps[0];
    auth =getAuth(app);
    storage = getStorage(app);
}


//import {auth,storage} from '@/firebase/client
export  {auth, storage};