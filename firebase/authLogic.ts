import {
  initializeAuth,
  getReactNativePersistence,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut,
  signInWithCredential,
  GoogleAuthProvider,
} from 'firebase/auth/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { firebaseApp } from './firebaseConfig'; // adjust path if needed

let authInstance = null;

GoogleSignin.configure({
  webClientId: '705320807477-4h621folh12dpfrbvslc3g4ij9c2p4df.apps.googleusercontent.com',
});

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

export const signInWithGoogle = async () => {
  const userInfo = await GoogleSignin.signIn();
  const tokens = await GoogleSignin.getTokens();
  const idToken = tokens.idToken;

  if (!idToken) throw new Error('No ID token returned from Google Sign-In');

  const credential = GoogleAuthProvider.credential(idToken);
  const auth = getAuthInstance();
  await signInWithCredential(auth, credential);
};
