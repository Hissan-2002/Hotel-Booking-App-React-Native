import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import * as FirebaseAuth from '@firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  // replace with your Firebase config
  apiKey: 'AIzaSyBsO2pkan8_ntO0NNqnNoMwGgZtfFcWPGU',
  authDomain: 'serene-fce96.firebaseapp.com',
  projectId: 'serene-fce96',
  storageBucket: 'serene-fce96.firebasestorage.app',
  messagingSenderId: '820192138584',
  appId: '1:820192138584:web:c652b00f07238b2f7c412d',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let authInstance: FirebaseAuth.Auth;
const getPersistence = (FirebaseAuth as { getReactNativePersistence?: (storage: typeof AsyncStorage) => unknown }).getReactNativePersistence;

try {
  if (getPersistence) {
    authInstance = FirebaseAuth.initializeAuth(app, {
      persistence: getPersistence(AsyncStorage) as never,
    });
  } else {
    authInstance = FirebaseAuth.getAuth(app);
  }
} catch {
  authInstance = FirebaseAuth.getAuth(app);
}

export const auth = authInstance;
export const db = getFirestore(app);
