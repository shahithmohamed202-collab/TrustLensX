import firebase, { auth } from "./firebaseConfig";

const googleProvider = auth ? new firebase.auth.GoogleAuthProvider() : null;

const ensureAuth = () => {
  if (!auth) {
    throw new Error("Firebase is not configured. Use local auth or set up .env variables.");
  }
  return auth;
};

export const signInWithGoogle = async () => {
  const currentAuth = ensureAuth();
  const result = await currentAuth.signInWithPopup(googleProvider);
  return result;
};

export const loginWithFirebaseEmail = async (email, password) => {
  const currentAuth = ensureAuth();
  const result = await currentAuth.signInWithEmailAndPassword(email, password);
  return result.user;
};

export const signupWithFirebaseEmail = async (email, password) => {
  const currentAuth = ensureAuth();
  const result = await currentAuth.createUserWithEmailAndPassword(email, password);
  return result.user;
};

export const resetPasswordWithFirebase = async (email) => {
  const currentAuth = ensureAuth();
  return currentAuth.sendPasswordResetEmail(email);
};
