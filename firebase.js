import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAO-H8aF3JNMrl4iyTrlwoRl9mh5DY7bkQ",
  authDomain: "chatcool-da7c4.firebaseapp.com",
  projectId: "chatcool-da7c4",
  storageBucket: "chatcool-da7c4.appspot.com",
  messagingSenderId: "574603781379",
  appId: "1:574603781379:web:bbb7d1ff29b2f3c1937536"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export const db = getFirestore(app);
