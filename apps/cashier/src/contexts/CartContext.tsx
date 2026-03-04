// ============================================================
// APT Cashier - Cart Context
// Jesyon panye: ajoute/retire pwodui, ogmante/diminye kantite
// ============================================================

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import type { CartItem, Product } from '@apt/types';

// ---------------------- STATE ----------------------

interface CartState {
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  taxRate: number;
}

const initialCartState: CartState = {
  items: [],
  subtotal: 0,
  tax: 0,
  total: 0,
  taxRate: 0.1,
};

// ---------------------- ACTIONS ----------------------

type CartAction =
  | { type: 'ADD_ITEM'; product: Product }
  | { type: 'REMOVE_ITEM'; productId: string }
  | { type: 'INCREMENT'; productId: string }
  | { type: 'DECREMENT'; productId: string }
  | { type: 'SET_QUANTITY'; productId: string; quantity: number }
  | { type: 'CLEAR_CART' };

function recalcTotals(items: CartItem[], taxRate: number): Pick<CartState, 'subtotal' | 'tax' | 'total'> {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const tax = Math.round(subtotal * taxRate);
  return { subtotal, tax, total: subtotal + tax };
}

function cartReducer(state: CartState, action: CartAction): CartState {
  let items: CartItem[];

  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find((i) => i.productId === action.product.id);
      if (existing) {
        items = state.items.map((i) =>
          i.productId === action.product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        const price = action.product.sellingPrice || action.product.purchasePrice * 2;
        items = [
          ...state.items,
          {
            productId: action.product.id,
            name: action.product.name,
            target: action.product.target,
            unitPrice: price,
            quantity: 1,
            imageUrl: action.product.imageUrl,
          },
        ];
      }
      return { ...state, items, ...recalcTotals(items, state.taxRate) };
    }

    case 'REMOVE_ITEM':
      items = state.items.filter((i) => i.productId !== action.productId);
      return { ...state, items, ...recalcTotals(items, state.taxRate) };

    case 'INCREMENT':
      items = state.items.map((i) =>
        i.productId === action.productId ? { ...i, quantity: i.quantity + 1 } : i
      );
      return { ...state, items, ...recalcTotals(items, state.taxRate) };

    case 'DECREMENT':
      items = state.items
        .map((i) =>
          i.productId === action.productId ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0);
      return { ...state, items, ...recalcTotals(items, state.taxRate) };

    case 'SET_QUANTITY':
      if (action.quantity <= 0) {
        items = state.items.filter((i) => i.productId !== action.productId);
      } else {
        items = state.items.map((i) =>
          i.productId === action.productId ? { ...i, quantity: action.quantity } : i
        );
      }
      return { ...state, items, ...recalcTotals(items, state.taxRate) };

    case 'CLEAR_CART':
      return { ...initialCartState };

    default:
      return state;
  }
}

// ---------------------- CONTEXT ----------------------

interface CartContextType extends CartState {
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
}

// ---------------------- PROVIDER ----------------------

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialCartState);

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        ...state,
        addItem: (product) => dispatch({ type: 'ADD_ITEM', product }),
        removeItem: (productId) => dispatch({ type: 'REMOVE_ITEM', productId }),
        increment: (productId) => dispatch({ type: 'INCREMENT', productId }),
        decrement: (productId) => dispatch({ type: 'DECREMENT', productId }),
        setQuantity: (productId, quantity) => dispatch({ type: 'SET_QUANTITY', productId, quantity }),
        clearCart: () => dispatch({ type: 'CLEAR_CART' }),
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
