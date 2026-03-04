// ============================================================
// APT System - Permission & Access Control Types
// ============================================================

import type { UserRole } from './index';

// Fine-grained permission types
export type Permission =
  // Admin permissions
  | 'admin.dashboard'
  | 'admin.users.view'
  | 'admin.users.create'
  | 'admin.users.edit'
  | 'admin.users.delete'
  | 'admin.settings.view'
  | 'admin.settings.edit'
  // Report permissions
  | 'reports.daily'
  | 'reports.monthly'
  | 'reports.revenue'
  | 'reports.export'
  // Menu permissions
  | 'menu.view'
  | 'menu.create'
  | 'menu.edit'
  | 'menu.delete'
  // Order permissions
  | 'orders.view'
  | 'orders.create'
  | 'orders.edit'
  | 'orders.cancel'
  | 'orders.process'
  // Cashier permissions
  | 'cashier.shift.open'
  | 'cashier.shift.close'
  | 'cashier.transactions.view'
  | 'cashier.transactions.process'
  | 'cashier.refund'
  // Hotel permissions
  | 'hotel.rooms.view'
  | 'hotel.rooms.manage'
  | 'hotel.reservations.view'
  | 'hotel.reservations.create'
  | 'hotel.reservations.edit'
  | 'hotel.reservations.cancel'
  | 'hotel.guests.view'
  | 'hotel.guests.manage'
  | 'hotel.checkin'
  | 'hotel.checkout'
  // Mini bar permissions
  | 'minibar.view'
  | 'minibar.sell'
  | 'minibar.manage'
  // Inventory permissions
  | 'inventory.view'
  | 'inventory.manage';

// Role-to-permissions mapping type
export type RolePermissions = Record<UserRole, Permission[]>;

// Default role permissions
export const DEFAULT_ROLE_PERMISSIONS: RolePermissions = {
  super_admin: [
    'admin.dashboard', 'admin.users.view', 'admin.users.create', 'admin.users.edit', 'admin.users.delete',
    'admin.settings.view', 'admin.settings.edit',
    'reports.daily', 'reports.monthly', 'reports.revenue', 'reports.export',
    'menu.view', 'menu.create', 'menu.edit', 'menu.delete',
    'orders.view', 'orders.create', 'orders.edit', 'orders.cancel', 'orders.process',
    'cashier.shift.open', 'cashier.shift.close', 'cashier.transactions.view', 'cashier.transactions.process', 'cashier.refund',
    'hotel.rooms.view', 'hotel.rooms.manage', 'hotel.reservations.view', 'hotel.reservations.create',
    'hotel.reservations.edit', 'hotel.reservations.cancel', 'hotel.guests.view', 'hotel.guests.manage',
    'hotel.checkin', 'hotel.checkout',
    'minibar.view', 'minibar.sell', 'minibar.manage',
    'inventory.view', 'inventory.manage',
  ],
  admin: [
    'admin.dashboard', 'admin.users.view', 'admin.users.create', 'admin.users.edit',
    'admin.settings.view', 'admin.settings.edit',
    'reports.daily', 'reports.monthly', 'reports.revenue',
    'menu.view', 'menu.create', 'menu.edit', 'menu.delete',
    'orders.view', 'orders.create', 'orders.edit', 'orders.cancel', 'orders.process',
    'hotel.rooms.view', 'hotel.rooms.manage', 'hotel.reservations.view', 'hotel.reservations.create',
    'hotel.reservations.edit', 'hotel.reservations.cancel', 'hotel.guests.view', 'hotel.guests.manage',
    'hotel.checkin', 'hotel.checkout',
    'minibar.view', 'minibar.sell', 'minibar.manage',
    'inventory.view', 'inventory.manage',
  ],
  comptable: [
    'admin.dashboard',
    'reports.daily', 'reports.monthly', 'reports.revenue', 'reports.export',
    'cashier.transactions.view',
    'orders.view',
  ],
  cashier: [
    'cashier.shift.open', 'cashier.shift.close',
    'cashier.transactions.view', 'cashier.transactions.process',
    'orders.view', 'orders.create', 'orders.edit',
    'minibar.sell',
  ],
  waiter: [
    'orders.view', 'orders.create', 'orders.edit',
    'menu.view',
  ],
  chef: [
    'orders.view', 'orders.process',
    'menu.view',
    'inventory.view', 'inventory.manage',
  ],
  receptionist: [
    'hotel.rooms.view',
    'hotel.reservations.view', 'hotel.reservations.create', 'hotel.reservations.edit',
    'hotel.guests.view', 'hotel.guests.manage',
    'hotel.checkin', 'hotel.checkout',
    'minibar.view', 'minibar.sell',
  ],
  housekeeper: [
    'hotel.rooms.view', 'hotel.rooms.manage',
  ],
};

// Which apps each role can access
export type AppName = 'admin' | 'cashier' | 'tablet' | 'restaurant' | 'hotel';

export const ROLE_APP_ACCESS: Record<UserRole, AppName[]> = {
  super_admin: ['admin', 'cashier', 'tablet', 'restaurant', 'hotel'],
  admin: ['admin', 'cashier', 'restaurant', 'hotel'],
  comptable: ['admin'],
  cashier: ['cashier'],
  waiter: ['tablet'],
  chef: ['restaurant'],
  receptionist: ['hotel'],
  housekeeper: ['hotel'],
};
