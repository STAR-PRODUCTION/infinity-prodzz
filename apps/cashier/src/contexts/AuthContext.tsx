// ============================================================
// APT Cashier - Auth Context
// Jesyon otantifikasyon kesye: login → envitasyon → chwazi biznis → modpas
// ============================================================

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import type { CashierInvitation } from '@apt/types';
import { mockInvitations } from '../data/mockData';

// ---------------------- STATE ----------------------

export type CashierAuthState =
  | 'loading'
  | 'unauthenticated'
  | 'invitation_check'
  | 'select_business'
  | 'create_password'
  | 'authenticated';

interface AuthState {
  authState: CashierAuthState;
  email: string | null;
  cashierId: string | null;
  cashierName: string | null;
  businessId: string | null;
  businessName: string | null;
  businessType: string | null;
  invitations: CashierInvitation[];
  selectedInvitation: CashierInvitation | null;
  isPasswordSet: boolean;
}

const initialState: AuthState = {
  authState: 'unauthenticated',
  email: null,
  cashierId: null,
  cashierName: null,
  businessId: null,
  businessName: null,
  businessType: null,
  invitations: [],
  selectedInvitation: null,
  isPasswordSet: false,
};

// ---------------------- ACTIONS ----------------------

type AuthAction =
  | { type: 'SET_LOADING' }
  | { type: 'SET_UNAUTHENTICATED' }
  | { type: 'SET_INVITATIONS'; email: string; invitations: CashierInvitation[] }
  | { type: 'NO_INVITATION' }
  | { type: 'SELECT_BUSINESS'; invitation: CashierInvitation }
  | { type: 'NEED_PASSWORD' }
  | { type: 'PASSWORD_SET'; cashierId: string; cashierName: string }
  | { type: 'SET_AUTHENTICATED'; email: string; cashierId: string; cashierName: string; businessId: string; businessName: string; businessType: string }
  | { type: 'LOGOUT' }
  | { type: 'SWITCH_CASHIER' };

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, authState: 'loading' };
    case 'SET_UNAUTHENTICATED':
      return { ...initialState };
    case 'SET_INVITATIONS':
      if (action.invitations.length === 0) {
        return { ...state, authState: 'unauthenticated', email: action.email, invitations: [] };
      }
      if (action.invitations.length === 1) {
        // Dirèkteman chwazi sèl biznis lan
        const inv = action.invitations[0];
        return {
          ...state,
          authState: 'create_password',
          email: action.email,
          invitations: action.invitations,
          selectedInvitation: inv,
          businessId: inv.businessId,
          businessName: inv.businessName,
          businessType: inv.businessType,
        };
      }
      return {
        ...state,
        authState: 'select_business',
        email: action.email,
        invitations: action.invitations,
      };
    case 'NO_INVITATION':
      return { ...state, authState: 'unauthenticated' };
    case 'SELECT_BUSINESS':
      return {
        ...state,
        authState: 'create_password',
        selectedInvitation: action.invitation,
        businessId: action.invitation.businessId,
        businessName: action.invitation.businessName,
        businessType: action.invitation.businessType,
      };
    case 'NEED_PASSWORD':
      return { ...state, authState: 'create_password' };
    case 'PASSWORD_SET':
      return {
        ...state,
        authState: 'authenticated',
        cashierId: action.cashierId,
        cashierName: action.cashierName,
        isPasswordSet: true,
      };
    case 'SET_AUTHENTICATED':
      return {
        ...state,
        authState: 'authenticated',
        email: action.email,
        cashierId: action.cashierId,
        cashierName: action.cashierName,
        businessId: action.businessId,
        businessName: action.businessName,
        businessType: action.businessType,
        isPasswordSet: true,
      };
    case 'LOGOUT':
    case 'SWITCH_CASHIER':
      return { ...initialState };
    default:
      return state;
  }
}

// ---------------------- CONTEXT ----------------------

interface AuthContextType extends AuthState {
  checkInvitations: (email: string) => Promise<boolean>;
  selectBusiness: (invitation: CashierInvitation) => void;
  createPassword: (password: string, fullName: string) => Promise<void>;
  logout: () => void;
  switchCashier: (email?: string) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}

// ---------------------- PROVIDER ----------------------

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Verifye envitasyon pou yon imèl
  const checkInvitations = async (email: string): Promise<boolean> => {
    dispatch({ type: 'SET_LOADING' });

    // Simulate network delay
    await new Promise((res) => setTimeout(res, 800));

    // TODO: Replace with Firestore query
    const invitations = mockInvitations.filter(
      (inv) => inv.email.toLowerCase() === email.toLowerCase() && !inv.isAccepted
    );

    if (invitations.length === 0) {
      dispatch({ type: 'SET_UNAUTHENTICATED' });
      return false;
    }

    dispatch({ type: 'SET_INVITATIONS', email, invitations });
    return true;
  };

  // Chwazi biznis (si plizye envitasyon)
  const selectBusiness = (invitation: CashierInvitation) => {
    dispatch({ type: 'SELECT_BUSINESS', invitation });
  };

  // Kreye modpas epi finalize otantifikasyon
  const createPassword = async (password: string, fullName: string) => {
    dispatch({ type: 'SET_LOADING' });
    await new Promise((res) => setTimeout(res, 600));

    // TODO: Firebase auth createUser + update profile + mark invitation accepted
    const cashierId = `cashier-${Date.now()}`;

    dispatch({
      type: 'SET_AUTHENTICATED',
      email: state.email!,
      cashierId,
      cashierName: fullName,
      businessId: state.businessId!,
      businessName: state.businessName!,
      businessType: state.businessType!,
    });
  };

  const logout = () => dispatch({ type: 'LOGOUT' });
  const switchCashier = (email?: string) => {
    // If email provided, start a new auth flow for that cashier
    dispatch({ type: 'SWITCH_CASHIER' });
    if (email) {
      // Auto-start invitation check for the new cashier
      setTimeout(() => checkInvitations(email), 200);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        checkInvitations,
        selectBusiness,
        createPassword,
        logout,
        switchCashier,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
