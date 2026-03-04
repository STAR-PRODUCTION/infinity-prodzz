// ============================================================
// APT System - Cashier Types
// Tip pou aplikasyon kesye (envitasyon, sesyon, kòmand)
// ============================================================

// ---------------------- INVITATION ----------------------

export interface CashierInvitation {
  id: string;
  email: string;
  businessId: string;
  businessName: string;
  businessType: string;
  role: 'cashier';
  invitedBy: string;
  isAccepted: boolean;
  acceptedAt?: Date;
  createdAt: Date;
}

// ---------------------- CASHIER SESSION ----------------------

export interface CashierSession {
  id: string;
  cashierId: string;
  cashierName: string;
  businessId: string;
  shiftType: 'morning' | 'afternoon' | 'night';
  startTime: Date;
  endTime?: Date;
  isActive: boolean;
  totalSales: number;
  totalOrders: number;
  totalCash: number;
  totalCard: number;
  totalMobile: number;
}

// ---------------------- CART ----------------------

export interface CartItem {
  productId: string;
  name: string;
  target: 'bar' | 'restaurant';
  unitPrice: number;
  quantity: number;
  imageUrl?: string;
}

// ---------------------- PENDING ORDER ----------------------

export type PendingOrderStatus = 'pending' | 'preparing' | 'ready' | 'paid';

export interface PendingOrder {
  id: string;
  businessId: string;
  orderNumber: string;
  tableNumber?: number;
  tabName?: string;
  items: PendingOrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: PendingOrderStatus;
  cashierId?: string;
  waiterId?: string;
  waiterName?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PendingOrderItem {
  productId: string;
  name: string;
  target: 'bar' | 'restaurant';
  quantity: number;
  unitPrice: number;
  total: number;
  notes?: string;
  kitchenStatus?: 'pending' | 'preparing' | 'ready';
}

// ---------------------- DAILY STATS ----------------------

export interface CashierDailyStats {
  totalSales: number;
  totalOrders: number;
  totalItems: number;
  cashTotal: number;
  cardTotal: number;
  mobileTotal: number;
  topProducts: { name: string; qty: number; revenue: number }[];
  hourlySales: { hour: string; amount: number }[];
}
