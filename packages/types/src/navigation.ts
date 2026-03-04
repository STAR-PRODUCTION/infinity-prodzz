// ============================================================
// APT System - Navigation & Route Types
// Defines the route structure for each app
// ============================================================

// ---------------------- ADMIN APP ROUTES ----------------------

export type AdminRoutes = {
  // Dashboard
  '/(dashboard)': undefined;
  '/(dashboard)/index': undefined;

  // User Management
  '/(users)': undefined;
  '/(users)/index': undefined;
  '/(users)/[id]': { id: string };
  '/(users)/create': undefined;

  // Reports
  '/(reports)': undefined;
  '/(reports)/daily': undefined;
  '/(reports)/monthly': undefined;
  '/(reports)/revenue': undefined;

  // Settings
  '/(settings)': undefined;
  '/(settings)/index': undefined;
  '/(settings)/roles': undefined;
  '/(settings)/menu': undefined;
  '/(settings)/rooms': undefined;
  '/(settings)/inventory': undefined;

  // Auth
  '/(auth)/login': undefined;
};

// ---------------------- CASHIER APP ROUTES ----------------------

export type CashierRoutes = {
  '/(auth)/login': undefined;
  '/(main)': undefined;
  '/(main)/index': undefined;
  '/(main)/new-order': undefined;
  '/(main)/orders': undefined;
  '/(main)/orders/[id]': { id: string };
  '/(main)/shift': undefined;
  '/(main)/shift/open': undefined;
  '/(main)/shift/close': undefined;
  '/(main)/transactions': undefined;
};

// ---------------------- TABLET APP ROUTES ----------------------

export type TabletRoutes = {
  '/(menu)': undefined;
  '/(menu)/index': undefined;
  '/(menu)/[category]': { category: string };
  '/(menu)/item/[id]': { id: string };
  '/(order)': undefined;
  '/(order)/cart': undefined;
  '/(order)/confirm': undefined;
  '/(order)/track/[id]': { id: string };
};

// ---------------------- RESTAURANT APP ROUTES ----------------------

export type RestaurantRoutes = {
  '/(auth)/login': undefined;
  '/(kitchen)': undefined;
  '/(kitchen)/index': undefined;
  '/(kitchen)/order/[id]': { id: string };
  '/(kitchen)/history': undefined;
  '/(kitchen)/inventory': undefined;
};

// ---------------------- HOTEL APP ROUTES ----------------------

export type HotelRoutes = {
  '/(auth)/login': undefined;
  '/(main)': undefined;
  '/(main)/index': undefined;

  // Rooms
  '/(rooms)': undefined;
  '/(rooms)/index': undefined;
  '/(rooms)/[id]': { id: string };

  // Reservations
  '/(reservations)': undefined;
  '/(reservations)/index': undefined;
  '/(reservations)/create': undefined;
  '/(reservations)/[id]': { id: string };

  // Guests
  '/(guests)': undefined;
  '/(guests)/index': undefined;
  '/(guests)/[id]': { id: string };
  '/(guests)/create': undefined;

  // Mini Bar
  '/(minibar)': undefined;
  '/(minibar)/index': undefined;
  '/(minibar)/room/[roomId]': { roomId: string };
};
