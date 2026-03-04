// ============================================================
// APT System - App Identifiers & Constants per App
// ============================================================

import type { AppName } from '@apt/types';

export interface AppInfo {
  name: AppName;
  displayName: string;
  description: string;
  brandColor: string;
  icon: string;
}

export const APPS: Record<AppName, AppInfo> = {
  admin: {
    name: 'admin',
    displayName: 'APT Admin',
    description: 'Pòtay Administratè - Jesyon konplè sistèm lan',
    brandColor: '#1a1a2e',
    icon: 'shield',
  },
  cashier: {
    name: 'cashier',
    displayName: 'APT Kesye',
    description: 'Pòtay Kesye - Tranzaksyon ak Vakasyon',
    brandColor: '#16213e',
    icon: 'calculator',
  },
  tablet: {
    name: 'tablet',
    displayName: 'APT Tablèt',
    description: 'Meni & Komand Kliyan',
    brandColor: '#0f3460',
    icon: 'tablet',
  },
  restaurant: {
    name: 'restaurant',
    displayName: 'APT Restoran',
    description: 'Jesyon Komand & Livrezon Kizin',
    brandColor: '#533483',
    icon: 'utensils',
  },
  hotel: {
    name: 'hotel',
    displayName: 'APT Otèl',
    description: 'Jesyon Chanm, Rezèvasyon & Mini Bar',
    brandColor: '#e94560',
    icon: 'building',
  },
};

// Payment method labels in Haitian Creole
export const PAYMENT_METHOD_LABELS = {
  cash: 'Kach',
  card: 'Kat',
  mobile_money: 'Lajan Mobil (MonCash/Natcash)',
  transfer: 'Transfè',
  room_charge: 'Chaje sou Chanm',
} as const;

// Menu category labels in Haitian Creole
export const MENU_CATEGORY_LABELS = {
  appetizer: 'Antre',
  main_course: 'Pla Prensipal',
  dessert: 'Desè',
  beverage: 'Bwason',
  cocktail: 'Koktèl',
  snack: 'Ti Manje',
  breakfast: 'Dejne',
  special: 'Espesyal Jou a',
} as const;

// Reservation status labels
export const RESERVATION_STATUS_LABELS = {
  pending: 'An Atant',
  confirmed: 'Konfime',
  checked_in: 'Antre (Check-in)',
  checked_out: 'Soti (Check-out)',
  cancelled: 'Anile',
} as const;

// Transaction type labels
export const TRANSACTION_TYPE_LABELS = {
  sale: 'Vant',
  refund: 'Ranbousman',
  room_charge: 'Chaj Chanm',
  deposit: 'Depo',
} as const;

// Mini bar item category labels
export const MINIBAR_CATEGORY_LABELS = {
  beverage: 'Bwason',
  snack: 'Ti Manje',
  alcohol: 'Alkòl',
  other: 'Lòt',
} as const;
