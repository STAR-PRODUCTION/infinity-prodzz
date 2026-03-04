// ============================================================
// APT System - Shared Configuration
// ============================================================

export * from './apps';
export * from './business';

export const APP_CONFIG = {
  name: 'APT System',
  description: 'Sistèm Jesyon Hotel, Restoran ak Mini Bar',
  version: '1.0.0',
  currency: 'HTG', // Haitian Gourde
  currencySymbol: 'G',
  timezone: 'America/Port-au-Prince',
  locale: 'ht-HT',
  taxRate: 0.1, // 10% tax
} as const;

export const COLLECTIONS = {
  USERS: 'users',
  MENU_ITEMS: 'menuItems',
  ORDERS: 'orders',
  ROOMS: 'rooms',
  RESERVATIONS: 'reservations',
  GUESTS: 'guests',
  TRANSACTIONS: 'transactions',
  CASHIER_SHIFTS: 'cashierShifts',
  MINI_BAR_ITEMS: 'miniBarItems',
  MINI_BAR_CONSUMPTIONS: 'miniBarConsumptions',
  INVENTORY: 'inventory',
  DAILY_REPORTS: 'dailyReports',
} as const;

export const ROLE_PERMISSIONS = {
  super_admin: {
    label: 'Super Administratè',
    access: ['admin', 'cashier', 'tablet', 'restaurant', 'hotel', 'reports', 'settings', 'users'],
  },
  admin: {
    label: 'Administratè',
    access: ['admin', 'cashier', 'restaurant', 'hotel', 'reports'],
  },
  comptable: {
    label: 'Kontab',
    access: ['admin', 'reports', 'transactions'],
  },
  cashier: {
    label: 'Kesye',
    access: ['cashier', 'orders', 'transactions'],
  },
  waiter: {
    label: 'Sèvè',
    access: ['tablet', 'orders'],
  },
  chef: {
    label: 'Chèf Kizin',
    access: ['restaurant', 'orders', 'inventory'],
  },
  receptionist: {
    label: 'Resepsyonis',
    access: ['hotel', 'reservations', 'rooms', 'guests'],
  },
  housekeeper: {
    label: 'Antretyen',
    access: ['hotel', 'rooms'],
  },
} as const;

export const ORDER_STATUS_LABELS = {
  pending: 'An Atant',
  confirmed: 'Konfime',
  preparing: 'Ap Prepare',
  ready: 'Prè',
  served: 'Sèvi',
  completed: 'Fini',
  cancelled: 'Anile',
} as const;

export const ROOM_STATUS_LABELS = {
  available: 'Disponib',
  occupied: 'Okipe',
  maintenance: 'Antretyen',
  cleaning: 'Ap Netwaye',
  reserved: 'Rezève',
} as const;

export const ROOM_TYPE_LABELS = {
  standard: 'Estanda',
  deluxe: 'Deliks',
  suite: 'Swit',
  presidential: 'Prezidansyèl',
  economy: 'Ekonomik',
} as const;

export const SHIFT_LABELS = {
  morning: 'Maten (6h - 14h)',
  afternoon: 'Aprè-midi (14h - 22h)',
  night: 'Nwit (22h - 6h)',
} as const;
