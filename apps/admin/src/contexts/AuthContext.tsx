// ============================================================
// APT Admin - Authentication Context
// Jere eta otantifikasyon ak flow login/setup
// ============================================================

import React, { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';
import {
  getFirebaseAuth,
  signIn,
  signUp,
  signOut,
  onAuthChange,
  getDB,
  getDocument,
  createDocument,
  updateDocument,
} from '@apt/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { updatePassword, type User as FirebaseUser } from 'firebase/auth';
import { COLLECTIONS } from '@apt/config';
import { DEFAULT_ADMIN_EMAIL, DEFAULT_ADMIN_PASSWORD } from '@apt/config';
import type { AdminProfile } from '@apt/types';

// ---------------------- State Types ----------------------

export type AuthState =
  | 'loading'
  | 'unauthenticated'
  | 'profile_incomplete'
  | 'password_change_required'
  | 'authenticated';

interface AuthContextState {
  authState: AuthState;
  firebaseUser: FirebaseUser | null;
  userProfile: any | null;
  error: string | null;
}

type AuthAction =
  | { type: 'SET_LOADING' }
  | { type: 'SET_UNAUTHENTICATED' }
  | { type: 'SET_PROFILE_INCOMPLETE'; firebaseUser: FirebaseUser; userProfile: any }
  | { type: 'SET_PASSWORD_CHANGE'; firebaseUser: FirebaseUser; userProfile: any }
  | { type: 'SET_AUTHENTICATED'; firebaseUser: FirebaseUser; userProfile: any }
  | { type: 'SET_ERROR'; error: string }
  | { type: 'CLEAR_ERROR' }
  | { type: 'UPDATE_PROFILE'; userProfile: any };

const initialState: AuthContextState = {
  authState: 'loading',
  firebaseUser: null,
  userProfile: null,
  error: null,
};

function authReducer(state: AuthContextState, action: AuthAction): AuthContextState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, authState: 'loading', error: null };
    case 'SET_UNAUTHENTICATED':
      return { ...state, authState: 'unauthenticated', firebaseUser: null, userProfile: null, error: null };
    case 'SET_PROFILE_INCOMPLETE':
      return { ...state, authState: 'profile_incomplete', firebaseUser: action.firebaseUser, userProfile: action.userProfile, error: null };
    case 'SET_PASSWORD_CHANGE':
      return { ...state, authState: 'password_change_required', firebaseUser: action.firebaseUser, userProfile: action.userProfile, error: null };
    case 'SET_AUTHENTICATED':
      return { ...state, authState: 'authenticated', firebaseUser: action.firebaseUser, userProfile: action.userProfile, error: null };
    case 'SET_ERROR':
      return { ...state, error: action.error };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    case 'UPDATE_PROFILE':
      return { ...state, userProfile: action.userProfile };
    default:
      return state;
  }
}

// ---------------------- Context ----------------------

interface AuthContextValue extends AuthContextState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  initializeSystem: () => Promise<{ email: string; password: string }>;
  completeProfile: (firstName: string, lastName: string, phone: string) => Promise<void>;
  changePassword: (newPassword: string) => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// ---------------------- Provider ----------------------

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Koute chanjman nan eta Firebase Auth
  useEffect(() => {
    const unsubscribe = onAuthChange(async (firebaseUser) => {
      if (!firebaseUser) {
        dispatch({ type: 'SET_UNAUTHENTICATED' });
        return;
      }

      try {
        // Jwenn profil itilizatè a nan Firestore
        const userProfile = await getDocument(COLLECTIONS.USERS, firebaseUser.uid);

        if (!userProfile) {
          // Itilizatè nan Auth men pa nan Firestore - kreye dokiman
          const db = getDB();
          const newProfile = {
            email: firebaseUser.email,
            role: 'super_admin',
            displayName: '',
            isActive: true,
            isProfileComplete: false,
            isPasswordChanged: false,
            firstName: '',
            lastName: '',
            phone: '',
          };
          await setDoc(doc(db, COLLECTIONS.USERS, firebaseUser.uid), {
            ...newProfile,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          dispatch({ type: 'SET_PROFILE_INCOMPLETE', firebaseUser, userProfile: { id: firebaseUser.uid, ...newProfile } });
          return;
        }

        // Tcheke eta profil la
        if (!userProfile.isProfileComplete) {
          dispatch({ type: 'SET_PROFILE_INCOMPLETE', firebaseUser, userProfile });
        } else if (!userProfile.isPasswordChanged) {
          dispatch({ type: 'SET_PASSWORD_CHANGE', firebaseUser, userProfile });
        } else {
          dispatch({ type: 'SET_AUTHENTICATED', firebaseUser, userProfile });
        }
      } catch (err: any) {
        console.error('Error checking user profile:', err);
        dispatch({ type: 'SET_ERROR', error: err.message });
        dispatch({ type: 'SET_UNAUTHENTICATED' });
      }
    });

    return () => unsubscribe();
  }, []);

  // Login
  const login = async (email: string, password: string) => {
    dispatch({ type: 'SET_LOADING' });
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      await signIn(email, password);
      // onAuthChange callback will handle the rest
    } catch (err: any) {
      let message = 'Erè koneksyon. Eseye ankò.';
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        message = 'Imel oswa modpas pa kòrèk.';
      } else if (err.code === 'auth/too-many-requests') {
        message = 'Twò anpil tantativ. Tann yon ti moman.';
      }
      dispatch({ type: 'SET_ERROR', error: message });
      dispatch({ type: 'SET_UNAUTHENTICATED' });
    }
  };

  // Logout
  const logout = async () => {
    try {
      await signOut();
      dispatch({ type: 'SET_UNAUTHENTICATED' });
    } catch (err: any) {
      dispatch({ type: 'SET_ERROR', error: 'Erè dekoneksyon.' });
    }
  };

  // Initialize system - kreye premye kont admin
  const initializeSystem = async () => {
    dispatch({ type: 'SET_LOADING' });
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      await signUp(DEFAULT_ADMIN_EMAIL, DEFAULT_ADMIN_PASSWORD);
      return { email: DEFAULT_ADMIN_EMAIL, password: DEFAULT_ADMIN_PASSWORD };
    } catch (err: any) {
      if (err.code === 'auth/email-already-in-use') {
        dispatch({ type: 'SET_ERROR', error: 'Kont admin deja kreye. Konekte ak kredansyèl ou.' });
      } else {
        dispatch({ type: 'SET_ERROR', error: 'Erè nan kreyasyon kont: ' + err.message });
      }
      dispatch({ type: 'SET_UNAUTHENTICATED' });
      throw err;
    }
  };

  // Complete profile
  const completeProfile = async (firstName: string, lastName: string, phone: string) => {
    if (!state.firebaseUser) return;
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      const updates = {
        firstName,
        lastName,
        phone,
        displayName: `${firstName} ${lastName}`,
        isProfileComplete: true,
      };
      await updateDocument(COLLECTIONS.USERS, state.firebaseUser.uid, updates);
      const updatedProfile = { ...state.userProfile, ...updates };
      dispatch({ type: 'UPDATE_PROFILE', userProfile: updatedProfile });
      dispatch({ type: 'SET_PASSWORD_CHANGE', firebaseUser: state.firebaseUser, userProfile: updatedProfile });
    } catch (err: any) {
      dispatch({ type: 'SET_ERROR', error: 'Erè nan mizajou profil: ' + err.message });
    }
  };

  // Change password
  const changePassword = async (newPassword: string) => {
    if (!state.firebaseUser) return;
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      const auth = getFirebaseAuth();
      if (auth.currentUser) {
        await updatePassword(auth.currentUser, newPassword);
      }
      await updateDocument(COLLECTIONS.USERS, state.firebaseUser.uid, {
        isPasswordChanged: true,
      });
      const updatedProfile = { ...state.userProfile, isPasswordChanged: true };
      dispatch({ type: 'SET_AUTHENTICATED', firebaseUser: state.firebaseUser, userProfile: updatedProfile });
    } catch (err: any) {
      dispatch({ type: 'SET_ERROR', error: 'Erè nan chanjman modpas: ' + err.message });
    }
  };

  const clearError = () => dispatch({ type: 'CLEAR_ERROR' });

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout,
        initializeSystem,
        completeProfile,
        changePassword,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ---------------------- Hook ----------------------

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth dwe itilize anndan AuthProvider');
  }
  return context;
}
