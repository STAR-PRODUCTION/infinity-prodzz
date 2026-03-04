// ============================================================
// APT System - Type Definitions
// Sistèm Jesyon Hotel, Restoran ak Mini Bar
// ============================================================

// Re-export sub-modules
export * from './permissions';
export * from './navigation';
export * from './business';
export * from './cashier';

// ---------------------- USER & AUTH ----------------------

export type UserRole =
  | 'super_admin'
  | 'admin'
  | 'comptable'
  | 'cashier'
  | 'waiter'
  | 'chef'
  | 'receptionist'
  | 'housekeeper';

export interface User {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  phoneNumber?: string;
  avatarUrl?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ---------------------- RESTAURANT ----------------------

export type MenuCategory =
  | 'appetizer'
  | 'main_course'
  | 'dessert'
  | 'beverage'
  | 'cocktail'
  | 'snack'
  | 'breakfast'
  | 'special';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  imageUrl?: string;
  isAvailable: boolean;
  preparationTime?: number; // in minutes
  ingredients?: string[];
  allergens?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'served'
  | 'completed'
  | 'cancelled';

export interface OrderItem {
  menuItemId: string;
  menuItemName: string;
  quantity: number;
  unitPrice: number;
  notes?: string;
  status: OrderStatus;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  tableNumber?: number;
  roomNumber?: string;
  customerId?: string;
  cashierId?: string;
  waiterId?: string;
  status: OrderStatus;
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod?: PaymentMethod;
  isPaid: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// ---------------------- HOTEL ----------------------

export type RoomType = 'standard' | 'deluxe' | 'suite' | 'presidential' | 'economy';

export type RoomStatus = 'available' | 'occupied' | 'maintenance' | 'cleaning' | 'reserved';

export interface Room {
  id: string;
  roomNumber: string;
  type: RoomType;
  floor: number;
  pricePerNight: number;
  status: RoomStatus;
  capacity: number;
  amenities: string[];
  description?: string;
  images?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type ReservationStatus = 'pending' | 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled';

export interface Reservation {
  id: string;
  reservationNumber: string;
  guestId: string;
  roomId: string;
  checkInDate: Date;
  checkOutDate: Date;
  numberOfGuests: number;
  status: ReservationStatus;
  totalPrice: number;
  isPaid: boolean;
  specialRequests?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  phoneNumber: string;
  idNumber?: string;
  nationality?: string;
  address?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// ---------------------- PAYMENT ----------------------

export type PaymentMethod = 'cash' | 'card' | 'mobile_money' | 'transfer' | 'room_charge';

export type TransactionType = 'sale' | 'refund' | 'room_charge' | 'deposit';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  paymentMethod: PaymentMethod;
  orderId?: string;
  reservationId?: string;
  cashierId: string;
  description?: string;
  createdAt: Date;
}

// ---------------------- CASHIER ----------------------

export type ShiftType = 'morning' | 'afternoon' | 'night';

export interface CashierShift {
  id: string;
  cashierId: string;
  shiftType: ShiftType;
  startTime: Date;
  endTime?: Date;
  openingBalance: number;
  closingBalance?: number;
  totalSales: number;
  totalTransactions: number;
  isActive: boolean;
  createdAt: Date;
}

// ---------------------- MINI BAR ----------------------

export interface MiniBarItem {
  id: string;
  name: string;
  price: number;
  category: 'beverage' | 'snack' | 'alcohol' | 'other';
  stock: number;
  minStock: number;
  imageUrl?: string;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface MiniBarConsumption {
  id: string;
  roomId: string;
  reservationId: string;
  items: {
    itemId: string;
    itemName: string;
    quantity: number;
    unitPrice: number;
  }[];
  total: number;
  isCharged: boolean;
  createdAt: Date;
}

// ---------------------- INVENTORY ----------------------

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  minimumStock: number;
  unit: string;
  costPerUnit: number;
  supplierId?: string;
  lastRestockDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// ---------------------- REPORTS ----------------------

export interface DailyReport {
  id: string;
  date: Date;
  totalRevenue: number;
  totalOrders: number;
  totalRoomsSold: number;
  occupancyRate: number;
  topSellingItems: { itemName: string; quantity: number }[];
  generatedBy: string;
  createdAt: Date;
}
