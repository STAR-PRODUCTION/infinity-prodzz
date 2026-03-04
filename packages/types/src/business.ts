// ============================================================
// APT System - Business Types
// Tip pou jesyon biznis (restoran, hotel, bar, bar/resto)
// ============================================================

// ---------------------- BUSINESS ----------------------

export type BusinessType = 'restaurant' | 'hotel' | 'bar' | 'bar_resto';

export interface Business {
  id: string;
  name: string;
  type: BusinessType;
  ownerId: string;
  settings: BusinessSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface BusinessSettings {
  multiTab: boolean; // true = plizye tablet sou tab, false = yon sèl servè ak tout tab
  currency: string;
  taxRate: number;
}

export interface BusinessStats {
  totalRevenue: number;
  totalOrders: number;
  totalExpenses: number;
  netProfit: number;
  receiptsPrinted: number;
  topProducts: TopProduct[];
  topCustomers: TopCustomer[];
  hourlySales: HourlySale[];
  sessionSales: SessionSale[];
}

// ---------------------- PRODUCTS / INVENTORY ----------------------

export type ProductTarget = 'bar' | 'restaurant';

export interface Product {
  id: string;
  businessId: string;
  name: string;
  target: ProductTarget;
  purchasePrice: number; // Pri de revient
  sellingPrice?: number; // Pri de vant (inikman pou bar)
  stock: number;
  minStock: number;
  unit: string;
  imageUrl?: string;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ---------------------- STAFF ----------------------

export type StaffRole = 'admin' | 'cashier' | 'cook' | 'waiter';

export interface Staff {
  id: string;
  businessId: string;
  userId?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: StaffRole;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ---------------------- EXPENSES ----------------------

export type ExpenseCategory =
  | 'ingredient'
  | 'salary'
  | 'rent'
  | 'utility'
  | 'maintenance'
  | 'transport'
  | 'other';

export interface Expense {
  id: string;
  businessId: string;
  amount: number;
  category: ExpenseCategory;
  description: string;
  date: Date;
  addedBy: string;
  createdAt: Date;
}

// ---------------------- RECEIPTS ----------------------

export interface Receipt {
  id: string;
  businessId: string;
  orderNumber: string;
  items: ReceiptItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: string;
  cashierId: string;
  cashierName: string;
  isPrinted: boolean;
  createdAt: Date;
}

export interface ReceiptItem {
  name: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

// ---------------------- STATS / CHARTS ----------------------

export interface HourlySale {
  hour: string;
  amount: number;
}

export interface TopProduct {
  name: string;
  quantity: number;
  revenue: number;
}

export interface TopCustomer {
  name: string;
  totalSpent: number;
  orderCount: number;
}

export interface SessionSale {
  sessionId: string;
  shiftType: string;
  cashierName: string;
  totalSales: number;
  totalOrders: number;
  receiptsPrinted: number;
  startTime: Date;
  endTime?: Date;
}

// ---------------------- ADMIN PROFILE ----------------------

export interface AdminProfile {
  isProfileComplete: boolean;
  isPasswordChanged: boolean;
  firstName: string;
  lastName: string;
  phone: string;
}
