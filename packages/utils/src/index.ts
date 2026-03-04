// ============================================================
// APT System - Shared Utilities
// ============================================================

import { APP_CONFIG } from '@apt/config';

/**
 * Fomate yon pri ak senbòl monè a
 */
export function formatCurrency(amount: number): string {
  return `${APP_CONFIG.currencySymbol} ${amount.toLocaleString('fr-HT', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Kalkile total ak taks
 */
export function calculateTotal(subtotal: number): {
  subtotal: number;
  tax: number;
  total: number;
} {
  const tax = subtotal * APP_CONFIG.taxRate;
  return {
    subtotal,
    tax: Math.round(tax * 100) / 100,
    total: Math.round((subtotal + tax) * 100) / 100,
  };
}

/**
 * Jenere yon nimewo kòmand inik
 */
export function generateOrderNumber(): string {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const randomStr = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ORD-${dateStr}-${randomStr}`;
}

/**
 * Jenere yon nimewo rezèvasyon inik
 */
export function generateReservationNumber(): string {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const randomStr = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `RES-${dateStr}-${randomStr}`;
}

/**
 * Fomate dat pou afichaj
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('fr-HT', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

/**
 * Fomate lè pou afichaj
 */
export function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('fr-HT', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/**
 * Fomate dat ak lè
 */
export function formatDateTime(date: Date): string {
  return `${formatDate(date)} ${formatTime(date)}`;
}

/**
 * Kalkile kantite nwit ant 2 dat
 */
export function calculateNights(checkIn: Date, checkOut: Date): number {
  const diffTime = checkOut.getTime() - checkIn.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Validate yon adrès imèl
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate yon nimewo telefòn
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^\+?[\d\s-]{8,15}$/;
  return phoneRegex.test(phone);
}

/**
 * Tronk yon tèks si li twò long
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}
