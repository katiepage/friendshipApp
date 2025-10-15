import {
  initializeAuth,
  getReactNativePersistence,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut,
} from 'firebase/auth/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { firebaseApp } from './firebaseConfig';

let authInstance = null;

export const getAuthInstance = () => {
  if (!authInstance) {
    authInstance = initializeAuth(firebaseApp, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  }
  return authInstance;
};

export const signUp = (email: string, password: string) =>
  createUserWithEmailAndPassword(getAuthInstance(), email, password);

export const logIn = (email: string, password: string) =>
  signInWithEmailAndPassword(getAuthInstance(), email, password);

export const logOut = () => signOut(getAuthInstance());

export const resetPassword = (email: string) =>
  sendPasswordResetEmail(getAuthInstance(), email);

export const verifyEmail = async () => {
  const user = getAuthInstance().currentUser;
  if (user) {
    await sendEmailVerification(user);
  }
};