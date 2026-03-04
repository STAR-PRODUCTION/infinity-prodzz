// ============================================================
// APT Tablet - Order Context
// Jesyon kòmand konplè: kreye → voye kès → suivi livrezon
// Rapèl chak 5 minit pou atik ki pa livre
// ============================================================

import React, { createContext, useContext, useReducer, useEffect, useCallback, ReactNode, useRef } from 'react';
import { Alert, Vibration } from 'react-native';
import {
  businessConfig,
  generateId,
  generateOrderNumber,
  mockActiveOrders,
  type TabletOrder,
  type TabletOrderItem,
  type TabletOrderStatus,
  type TabletItemDeliveryStatus,
  type MenuProduct,
} from '../data/mockData';

// ──────────────────────────────────────────────────
// STATE
// ──────────────────────────────────────────────────

interface OrderState {
  // Kòmand aktif (draft oswa voye, pa fini)
  activeOrders: TabletOrder[];
  // Kòmand finalize
  completedOrders: TabletOrder[];
  // Draft aktèl ke nap konstwi
  currentDraft: TabletOrder | null;
  // Config
  multiTab: boolean;
  taxRate: number;
}

const initialState: OrderState = {
  activeOrders: mockActiveOrders,
  completedOrders: [],
  currentDraft: null,
  multiTab: businessConfig.multiTab,
  taxRate: businessConfig.taxRate,
};

// ──────────────────────────────────────────────────
// ACTIONS
// ──────────────────────────────────────────────────

type OrderAction =
  | { type: 'START_DRAFT'; tableNumber: number; waiterName: string }
  | { type: 'ADD_ITEM'; product: MenuProduct }
  | { type: 'REMOVE_ITEM'; itemId: string }
  | { type: 'UPDATE_QUANTITY'; itemId: string; delta: number }
  | { type: 'UPDATE_NOTES'; itemId: string; notes: string }
  | { type: 'CLEAR_DRAFT' }
  | { type: 'SEND_ORDER' }
  | { type: 'ORDER_VALIDATED'; orderId: string }
  | { type: 'UPDATE_ITEM_STATUS'; orderId: string; itemId: string; status: TabletItemDeliveryStatus }
  | { type: 'UPDATE_ORDER_STATUS'; orderId: string; status: TabletOrderStatus }
  | { type: 'MARK_DELIVERED'; orderId: string; itemId: string }
  | { type: 'MARK_ORDER_PAID'; orderId: string }
  | { type: 'DELIVERY_REMINDER_SENT'; orderId: string }
  | { type: 'SIMULATE_KITCHEN_UPDATE' };

function recalcOrder(items: TabletOrderItem[], taxRate: number) {
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const tax = Math.round(subtotal * taxRate);
  return { subtotal, tax, total: subtotal + tax };
}

function deriveOrderStatus(items: TabletOrderItem[], currentStatus: TabletOrderStatus): TabletOrderStatus {
  if (currentStatus === 'draft' || currentStatus === 'sent' || currentStatus === 'cancelled' || currentStatus === 'paid') {
    return currentStatus;
  }
  
  const nonCancelled = items.filter(i => i.deliveryStatus !== 'cancelled');
  if (nonCancelled.length === 0) return 'cancelled';
  
  const allDelivered = nonCancelled.every(i => i.deliveryStatus === 'delivered');
  if (allDelivered) return 'fully_delivered';
  
  const anyDelivered = nonCancelled.some(i => i.deliveryStatus === 'delivered');
  if (anyDelivered) return 'partially_delivered';
  
  return 'validated';
}

function orderReducer(state: OrderState, action: OrderAction): OrderState {
  switch (action.type) {
    
    case 'START_DRAFT': {
      const draft: TabletOrder = {
        id: generateId(),
        orderNumber: generateOrderNumber(),
        tableNumber: action.tableNumber,
        tabName: `Tab ${action.tableNumber}`,
        waiterName: action.waiterName,
        items: [],
        subtotal: 0,
        tax: 0,
        total: 0,
        status: 'draft',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      return { ...state, currentDraft: draft };
    }

    case 'ADD_ITEM': {
      if (!state.currentDraft) return state;
      const existing = state.currentDraft.items.find(i => i.productId === action.product.id);
      let items: TabletOrderItem[];
      
      if (existing) {
        items = state.currentDraft.items.map(i =>
          i.productId === action.product.id
            ? { ...i, quantity: i.quantity + 1, total: (i.quantity + 1) * i.unitPrice }
            : i
        );
      } else {
        const price = action.product.sellingPrice || action.product.purchasePrice * 2;
        items = [
          ...state.currentDraft.items,
          {
            id: generateId(),
            productId: action.product.id,
            name: action.product.name,
            quantity: 1,
            unitPrice: price,
            total: price,
            target: action.product.target,
            notes: '',
            imageUrl: action.product.imageUrl || '📦',
            deliveryStatus: 'waiting_validation',
            deliveryStatusUpdatedAt: new Date(),
          },
        ];
      }
      
      const totals = recalcOrder(items, state.taxRate);
      return {
        ...state,
        currentDraft: { ...state.currentDraft, items, ...totals, updatedAt: new Date() },
      };
    }

    case 'REMOVE_ITEM': {
      if (!state.currentDraft) return state;
      const items = state.currentDraft.items.filter(i => i.id !== action.itemId);
      const totals = recalcOrder(items, state.taxRate);
      return {
        ...state,
        currentDraft: { ...state.currentDraft, items, ...totals, updatedAt: new Date() },
      };
    }

    case 'UPDATE_QUANTITY': {
      if (!state.currentDraft) return state;
      let items = state.currentDraft.items.map(i => {
        if (i.id !== action.itemId) return i;
        const newQty = Math.max(0, i.quantity + action.delta);
        return { ...i, quantity: newQty, total: newQty * i.unitPrice };
      }).filter(i => i.quantity > 0);
      
      const totals = recalcOrder(items, state.taxRate);
      return {
        ...state,
        currentDraft: { ...state.currentDraft, items, ...totals, updatedAt: new Date() },
      };
    }

    case 'UPDATE_NOTES': {
      if (!state.currentDraft) return state;
      const items = state.currentDraft.items.map(i =>
        i.id === action.itemId ? { ...i, notes: action.notes } : i
      );
      return { ...state, currentDraft: { ...state.currentDraft, items, updatedAt: new Date() } };
    }

    case 'CLEAR_DRAFT':
      return { ...state, currentDraft: null };

    case 'SEND_ORDER': {
      if (!state.currentDraft || state.currentDraft.items.length === 0) return state;
      const sent: TabletOrder = {
        ...state.currentDraft,
        status: 'sent',
        updatedAt: new Date(),
      };
      return {
        ...state,
        activeOrders: [...state.activeOrders, sent],
        currentDraft: null,
      };
    }

    case 'ORDER_VALIDATED': {
      const activeOrders = state.activeOrders.map(o => {
        if (o.id !== action.orderId) return o;
        // Apre validasyon: Bar → validated (pou livre), Restoran → sent_to_kitchen
        const items = o.items.map(i => ({
          ...i,
          deliveryStatus: (i.target === 'bar' ? 'validated' : 'sent_to_kitchen') as TabletItemDeliveryStatus,
          deliveryStatusUpdatedAt: new Date(),
        }));
        return {
          ...o,
          items,
          status: 'validated' as TabletOrderStatus,
          validatedAt: new Date(),
          updatedAt: new Date(),
        };
      });
      return { ...state, activeOrders };
    }

    case 'UPDATE_ITEM_STATUS': {
      const activeOrders = state.activeOrders.map(o => {
        if (o.id !== action.orderId) return o;
        const items = o.items.map(i =>
          i.id === action.itemId
            ? { ...i, deliveryStatus: action.status, deliveryStatusUpdatedAt: new Date() }
            : i
        );
        const newStatus = deriveOrderStatus(items, o.status);
        return { ...o, items, status: newStatus, updatedAt: new Date() };
      });
      return { ...state, activeOrders };
    }

    case 'MARK_DELIVERED': {
      const activeOrders = state.activeOrders.map(o => {
        if (o.id !== action.orderId) return o;
        const items = o.items.map(i =>
          i.id === action.itemId
            ? { ...i, deliveryStatus: 'delivered' as TabletItemDeliveryStatus, deliveryStatusUpdatedAt: new Date() }
            : i
        );
        const newStatus = deriveOrderStatus(items, o.status);
        return { ...o, items, status: newStatus, updatedAt: new Date() };
      });
      return { ...state, activeOrders };
    }

    case 'MARK_ORDER_PAID': {
      const order = state.activeOrders.find(o => o.id === action.orderId);
      if (!order) return state;
      const paidOrder: TabletOrder = { ...order, status: 'paid', paidAt: new Date(), updatedAt: new Date() };
      return {
        ...state,
        activeOrders: state.activeOrders.filter(o => o.id !== action.orderId),
        completedOrders: [...state.completedOrders, paidOrder],
      };
    }

    case 'DELIVERY_REMINDER_SENT': {
      const activeOrders = state.activeOrders.map(o =>
        o.id === action.orderId ? { ...o, lastDeliveryReminder: new Date() } : o
      );
      return { ...state, activeOrders };
    }

    // Simule repons kizin (pou demo)
    case 'SIMULATE_KITCHEN_UPDATE': {
      const activeOrders = state.activeOrders.map(o => {
        const items = o.items.map(i => {
          if (i.target !== 'restaurant') return i;
          if (i.deliveryStatus === 'sent_to_kitchen') {
            return { ...i, deliveryStatus: 'preparing' as TabletItemDeliveryStatus, deliveryStatusUpdatedAt: new Date() };
          }
          if (i.deliveryStatus === 'preparing') {
            return { ...i, deliveryStatus: 'ready' as TabletItemDeliveryStatus, deliveryStatusUpdatedAt: new Date() };
          }
          return i;
        });
        const newStatus = deriveOrderStatus(items, o.status);
        return { ...o, items, status: newStatus, updatedAt: new Date() };
      });
      return { ...state, activeOrders };
    }

    default:
      return state;
  }
}

// ──────────────────────────────────────────────────
// CONTEXT
// ──────────────────────────────────────────────────

interface OrderContextType extends OrderState {
  startDraft: (tableNumber: number, waiterName: string) => void;
  addItem: (product: MenuProduct) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  updateNotes: (itemId: string, notes: string) => void;
  clearDraft: () => void;
  sendOrder: () => void;
  validateOrder: (orderId: string) => void;
  markItemDelivered: (orderId: string, itemId: string) => void;
  markOrderPaid: (orderId: string) => void;
  simulateKitchenUpdate: () => void;
  draftItemCount: number;
  draftTotal: number;
  pendingDeliveryCount: number;
}

const OrderContext = createContext<OrderContextType | null>(null);

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrders dwe andedan OrderProvider');
  return ctx;
}

// ──────────────────────────────────────────────────
// PROVIDER
// ──────────────────────────────────────────────────

export function OrderProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(orderReducer, initialState);
  const reminderRef = useRef<NodeJS.Timeout | null>(null);

  // ═══ RAPÈL LIVREZON CHAK 5 MINIT ═══
  useEffect(() => {
    reminderRef.current = setInterval(() => {
      const now = Date.now();
      state.activeOrders.forEach(order => {
        if (order.status === 'paid' || order.status === 'draft' || order.status === 'sent' || order.status === 'cancelled') return;
        
        // Tcheke si gen atik valide/prè men ki pa livre
        const undelivered = order.items.filter(i =>
          i.deliveryStatus === 'validated' || i.deliveryStatus === 'ready'
        );
        
        if (undelivered.length === 0) return;
        
        // Si dènye rapèl te mwens ke 5 minit, pa rapele ankò
        const lastReminder = order.lastDeliveryReminder?.getTime() || 0;
        if (now - lastReminder < 5 * 60000) return;

        // Tcheke si gentan peye men pa livre
        const barUndelivered = undelivered.filter(i => i.target === 'bar');
        const restoReady = undelivered.filter(i => i.target === 'restaurant' && i.deliveryStatus === 'ready');

        if (barUndelivered.length > 0 || restoReady.length > 0) {
          Vibration.vibrate([200, 100, 200]);
          
          const itemNames = [...barUndelivered, ...restoReady].map(i => `• ${i.quantity}× ${i.name}`).join('\n');
          Alert.alert(
            `Rapèl Livrezon — ${order.tabName}`,
            `Atik sa yo prè men pa livre toujou:\n\n${itemNames}\n\n${order.orderNumber}`,
            [
              {
                text: 'M ap livre kounyela',
                onPress: () => {
                  [...barUndelivered, ...restoReady].forEach(item => {
                    dispatch({ type: 'MARK_DELIVERED', orderId: order.id, itemId: item.id });
                  });
                },
              },
              {
                text: 'Rapèl pita',
                onPress: () => dispatch({ type: 'DELIVERY_REMINDER_SENT', orderId: order.id }),
              },
            ]
          );
          dispatch({ type: 'DELIVERY_REMINDER_SENT', orderId: order.id });
        }
      });
    }, 5 * 60000); // Chak 5 minit

    return () => {
      if (reminderRef.current) clearInterval(reminderRef.current);
    };
  }, [state.activeOrders]);

  // ═══ SIMILE VALIDASYON KÈS OTOMATIK (pou demo) ═══
  useEffect(() => {
    const timer = setInterval(() => {
      state.activeOrders.forEach(order => {
        if (order.status === 'sent') {
          // Otomatikman valide apre 3 segonn (pou demo)
          setTimeout(() => {
            dispatch({ type: 'ORDER_VALIDATED', orderId: order.id });
          }, 3000);
        }
      });
    }, 2000);
    return () => clearInterval(timer);
  }, [state.activeOrders]);

  const draftItemCount = state.currentDraft?.items.reduce((s, i) => s + i.quantity, 0) || 0;
  const draftTotal = state.currentDraft?.total || 0;
  const pendingDeliveryCount = state.activeOrders.reduce((count, o) => {
    return count + o.items.filter(i =>
      i.deliveryStatus !== 'delivered' && i.deliveryStatus !== 'cancelled' && i.deliveryStatus !== 'waiting_validation'
    ).length;
  }, 0);

  return (
    <OrderContext.Provider
      value={{
        ...state,
        startDraft: (tableNumber, waiterName) => dispatch({ type: 'START_DRAFT', tableNumber, waiterName }),
        addItem: (product) => dispatch({ type: 'ADD_ITEM', product }),
        removeItem: (itemId) => dispatch({ type: 'REMOVE_ITEM', itemId }),
        updateQuantity: (itemId, delta) => dispatch({ type: 'UPDATE_QUANTITY', itemId, delta }),
        updateNotes: (itemId, notes) => dispatch({ type: 'UPDATE_NOTES', itemId, notes }),
        clearDraft: () => dispatch({ type: 'CLEAR_DRAFT' }),
        sendOrder: () => dispatch({ type: 'SEND_ORDER' }),
        validateOrder: (orderId) => dispatch({ type: 'ORDER_VALIDATED', orderId }),
        markItemDelivered: (orderId, itemId) => dispatch({ type: 'MARK_DELIVERED', orderId, itemId }),
        markOrderPaid: (orderId) => dispatch({ type: 'MARK_ORDER_PAID', orderId }),
        simulateKitchenUpdate: () => dispatch({ type: 'SIMULATE_KITCHEN_UPDATE' }),
        draftItemCount,
        draftTotal,
        pendingDeliveryCount,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}
