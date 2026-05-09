import {
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from 'firebase/auth';
import { auth, googleProvider } from './config';

export const signInWithGooglePopup = () => signInWithPopup(auth, googleProvider);

export const signOutUser = async () => {
  await signOut(auth);
};

export const onAuthStateChangedListener = (callback: (currentUser: any) => void) => onAuthStateChanged(auth, callback);

export const signUpWithEmail = (email: string, password: string) => createUserWithEmailAndPassword(auth, email, password);

export const signInWithEmail = (email: string, password: string) => signInWithEmailAndPassword(auth, email, password);
