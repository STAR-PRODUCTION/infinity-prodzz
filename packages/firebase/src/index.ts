// ============================================================
// APT System - Firebase Package Entry Point
// ============================================================

// Firebase App
export { getFirebaseApp, firebaseConfig } from './firebaseConfig';

// Auth
export {
  getFirebaseAuth,
  signIn,
  signUp,
  signOut,
  onAuthChange,
} from './auth';
export type { FirebaseUser } from './auth';

// Firestore
export {
  getDB,
  getCollection,
  getDocument,
  createDocument,
  updateDocument,
  deleteDocument,
  subscribeToCollection,
  subscribeToDocument,
  where,
  orderBy,
  limit,
  serverTimestamp,
} from './firestore';
