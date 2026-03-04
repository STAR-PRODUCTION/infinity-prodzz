// ============================================================
// APT System - Business Configuration Constants
// ============================================================

export const BUSINESS_TYPE_LABELS = {
  restaurant: 'Restoran',
  hotel: 'Otèl',
  bar: 'Ba',
  bar_resto: 'Ba/Restoran',
} as const;

export const STAFF_ROLE_LABELS = {
  admin: 'Administratè',
  cashier: 'Kesye',
  cook: 'Kizinyè',
  waiter: 'Sèvè',
} as const;

export const EXPENSE_CATEGORY_LABELS = {
  ingredient: 'Engredyan',
  salary: 'Salè',
  rent: 'Lwaye',
  utility: 'Sèvis (Kouran/Dlo)',
  maintenance: 'Antretyen',
  transport: 'Transpò',
  other: 'Lòt',
} as const;

export const PRODUCT_TARGET_LABELS = {
  bar: 'Ba',
  restaurant: 'Restoran',
} as const;

export const TAB_MODE_LABELS = {
  multi: 'Multi-Tab (Yon tablet pa tab)',
  single: 'One-Tab (Yon sèvè jere tout tab)',
} as const;

export const SHIFT_TYPE_LABELS = {
  morning: 'Maten',
  afternoon: 'Aprè-midi',
  night: 'Aswè',
} as const;

export const DEFAULT_ADMIN_EMAIL = 'admin@apt-system.com';
export const DEFAULT_ADMIN_PASSWORD = 'TempPass123!';
