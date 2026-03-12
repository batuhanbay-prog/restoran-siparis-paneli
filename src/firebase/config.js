import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBAoNBlk1wVjIIOKZ0NmHI_kcJp-nnIEo0",
  authDomain: "restoran-siparis-paneli.firebaseapp.com",
  projectId: "restoran-siparis-paneli",
  storageBucket: "restoran-siparis-paneli.firebasestorage.app",
  messagingSenderId: "416273265890",
  appId: "1:416273265890:web:18c075d204a560ab3f9abb",
  measurementId: "G-PBS1QXYRXZ"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
