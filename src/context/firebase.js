import { initializeApp } from 'firebase/app'
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

export const firebaseConfig = {
  apiKey: 'AIzaSyC7-O66Mgg8U7RJyeItsq5ms4Zg0VnmXJs',
  authDomain: 'confbeer-tp-a2dde.firebaseapp.com',
  projectId: 'confbeer-tp-a2dde',
  storageBucket: 'confbeer-tp-a2dde.firebasestorage.app',
  messagingSenderId: '746744560838',
  appId: '1:746744560838:web:235c7a03c5819471ef6bc7',
  measurementId: 'G-90H3CLLBMT'
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

export async function register(email, password) {
  try {
    const { user } = await createUserWithEmailAndPassword(auth, email, password)
    return user
  } catch (error) {
    console.error(error.code)
    return error.code
  }
}

export async function login(email, password) {
  try {
    const { user } = await signInWithEmailAndPassword(auth, email, password)
    return user
  } catch (error) {
    console.error(error.code)
    return error.code
  }
}

export async function logout() {
  await signOut(auth)
}
