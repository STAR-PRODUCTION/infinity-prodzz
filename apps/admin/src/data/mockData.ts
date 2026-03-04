// ============================================================
// APT Admin - Mock Data (Done fiktif pou devlopman)
// Done sa yo ap ranplase ak done reyèl nan Firebase
// ============================================================

import type {
  Business,
  BusinessStats,
  Product,
  Staff,
  Receipt,
  Expense,
  HourlySale,
  TopProduct,
  TopCustomer,
  SessionSale,
} from '@apt/types';

// ---------------------- BUSINESSES ----------------------

export const mockBusinesses: Business[] = [
  {
    id: 'biz-1',
    name: 'Lakay Grill & Bar',
    type: 'bar_resto',
    ownerId: 'admin-1',
    settings: { multiTab: true, currency: 'HTG', taxRate: 0.1 },
    createdAt: new Date('2025-06-15'),
    updatedAt: new Date('2026-03-01'),
  },
  {
    id: 'biz-2',
    name: 'Prestige Lounge',
    type: 'bar',
    ownerId: 'admin-1',
    settings: { multiTab: false, currency: 'HTG', taxRate: 0.1 },
    createdAt: new Date('2025-09-20'),
    updatedAt: new Date('2026-03-01'),
  },
];

// ---------------------- BUSINESS STATS ----------------------

export const mockBusinessStats: Record<string, BusinessStats> = {
  'biz-1': {
    totalRevenue: 187500,
    totalOrders: 124,
    totalExpenses: 68000,
    netProfit: 119500,
    receiptsPrinted: 112,
    topProducts: [
      { name: 'Griot ak Bannann', quantity: 45, revenue: 22500 },
      { name: 'Prestige', quantity: 68, revenue: 10200 },
      { name: 'Pwason Gro Sèl', quantity: 32, revenue: 19200 },
      { name: 'Barbancourt 5 Etoile', quantity: 28, revenue: 8400 },
      { name: 'Tassot Kabrit', quantity: 22, revenue: 15400 },
    ],
    topCustomers: [
      { name: 'Jean-Marc Pierre', totalSpent: 12500, orderCount: 8 },
      { name: 'Marie Desrosiers', totalSpent: 9800, orderCount: 6 },
      { name: 'Patrick Belizaire', totalSpent: 8200, orderCount: 5 },
      { name: 'Sophia Charles', totalSpent: 7500, orderCount: 7 },
    ],
    hourlySales: [
      { hour: '8h', amount: 3200 },
      { hour: '9h', amount: 5400 },
      { hour: '10h', amount: 8100 },
      { hour: '11h', amount: 14500 },
      { hour: '12h', amount: 22800 },
      { hour: '13h', amount: 19600 },
      { hour: '14h', amount: 12300 },
      { hour: '15h', amount: 8700 },
      { hour: '16h', amount: 9200 },
      { hour: '17h', amount: 15800 },
      { hour: '18h', amount: 21400 },
      { hour: '19h', amount: 18900 },
      { hour: '20h', amount: 16200 },
      { hour: '21h', amount: 11400 },
    ],
    sessionSales: [
      { sessionId: 's1', shiftType: 'morning', cashierName: 'Marie Joseph', totalSales: 52000, totalOrders: 38, receiptsPrinted: 35, startTime: new Date('2026-03-03T06:00:00'), endTime: new Date('2026-03-03T14:00:00') },
      { sessionId: 's2', shiftType: 'afternoon', cashierName: 'Jean Baptiste', totalSales: 78500, totalOrders: 52, receiptsPrinted: 48, startTime: new Date('2026-03-03T14:00:00'), endTime: new Date('2026-03-03T22:00:00') },
      { sessionId: 's3', shiftType: 'night', cashierName: 'Pierre Louis', totalSales: 57000, totalOrders: 34, receiptsPrinted: 29, startTime: new Date('2026-03-03T22:00:00') },
    ],
  },
  'biz-2': {
    totalRevenue: 94200,
    totalOrders: 67,
    totalExpenses: 32000,
    netProfit: 62200,
    receiptsPrinted: 58,
    topProducts: [
      { name: 'Prestige', quantity: 89, revenue: 13350 },
      { name: 'Heineken', quantity: 42, revenue: 8400 },
      { name: 'Barbancourt', quantity: 35, revenue: 10500 },
      { name: 'Coca-Cola', quantity: 58, revenue: 4350 },
      { name: 'Red Bull Vodka', quantity: 25, revenue: 6250 },
    ],
    topCustomers: [
      { name: 'Ricardo Blanc', totalSpent: 8900, orderCount: 12 },
      { name: 'Fabienne Paul', totalSpent: 6700, orderCount: 8 },
      { name: 'Antoine Marcelin', totalSpent: 5300, orderCount: 6 },
    ],
    hourlySales: [
      { hour: '16h', amount: 4200 },
      { hour: '17h', amount: 7800 },
      { hour: '18h', amount: 12500 },
      { hour: '19h', amount: 18900 },
      { hour: '20h', amount: 22100 },
      { hour: '21h', amount: 15600 },
      { hour: '22h', amount: 8400 },
      { hour: '23h', amount: 4700 },
    ],
    sessionSales: [
      { sessionId: 's4', shiftType: 'afternoon', cashierName: 'Sandra Michel', totalSales: 42500, totalOrders: 32, receiptsPrinted: 28, startTime: new Date('2026-03-03T14:00:00'), endTime: new Date('2026-03-03T22:00:00') },
      { sessionId: 's5', shiftType: 'night', cashierName: 'Frantz Exil', totalSales: 51700, totalOrders: 35, receiptsPrinted: 30, startTime: new Date('2026-03-03T22:00:00') },
    ],
  },
};

// ---------------------- PRODUCTS (INVENTORY + MENU) ----------------------

export const mockProducts: Product[] = [
  // ═══ Bar products — Lakay Grill & Bar ═══
  { id: 'p1', businessId: 'biz-1', name: 'Prestige (Byè)', target: 'bar', purchasePrice: 80, sellingPrice: 150, stock: 48, minStock: 24, unit: 'boutèy', imageUrl: '🍺', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p2', businessId: 'biz-1', name: 'Coca-Cola', target: 'bar', purchasePrice: 35, sellingPrice: 75, stock: 36, minStock: 24, unit: 'boutèy', imageUrl: '🥤', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p3', businessId: 'biz-1', name: 'Barbancourt 5 Etoile', target: 'bar', purchasePrice: 150, sellingPrice: 300, stock: 12, minStock: 6, unit: 'boutèy', imageUrl: '🥃', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p4', businessId: 'biz-1', name: 'Heineken', target: 'bar', purchasePrice: 100, sellingPrice: 200, stock: 30, minStock: 12, unit: 'boutèy', imageUrl: '🍻', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p5', businessId: 'biz-1', name: 'Sprite', target: 'bar', purchasePrice: 35, sellingPrice: 75, stock: 24, minStock: 12, unit: 'boutèy', imageUrl: '🧃', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p6', businessId: 'biz-1', name: 'Dlo Culligan', target: 'bar', purchasePrice: 15, sellingPrice: 50, stock: 60, minStock: 24, unit: 'boutèy', imageUrl: '💧', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p7', businessId: 'biz-1', name: 'Red Bull', target: 'bar', purchasePrice: 80, sellingPrice: 150, stock: 18, minStock: 12, unit: 'kann', imageUrl: '⚡', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p8', businessId: 'biz-1', name: 'Jus Tampico', target: 'bar', purchasePrice: 50, sellingPrice: 100, stock: 20, minStock: 12, unit: 'boutèy', imageUrl: '🧃', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p9', businessId: 'biz-1', name: 'Rhum Bakara', target: 'bar', purchasePrice: 200, sellingPrice: 350, stock: 8, minStock: 4, unit: 'boutèy', imageUrl: '🍶', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p10', businessId: 'biz-1', name: 'Whisky Jack Daniels', target: 'bar', purchasePrice: 350, sellingPrice: 700, stock: 6, minStock: 2, unit: 'boutèy', imageUrl: '🥃', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },

  // ═══ Restaurant — Matyè Premyè (Raw Materials) — Lakay Grill & Bar ═══
  { id: 'rm1', businessId: 'biz-1', name: 'Diri (Sak 25lb)', target: 'restaurant', purchasePrice: 1200, stock: 5, minStock: 2, unit: 'sak', imageUrl: '🌾', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'rm2', businessId: 'biz-1', name: 'Pwa Nwa (Sak)', target: 'restaurant', purchasePrice: 800, stock: 3, minStock: 2, unit: 'sak', imageUrl: '🫘', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'rm3', businessId: 'biz-1', name: 'Vyann Bèf (Liv)', target: 'restaurant', purchasePrice: 350, stock: 15, minStock: 5, unit: 'liv', imageUrl: '🥩', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'rm4', businessId: 'biz-1', name: 'Vyann Kochon (Liv)', target: 'restaurant', purchasePrice: 250, stock: 20, minStock: 5, unit: 'liv', imageUrl: '🥓', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'rm5', businessId: 'biz-1', name: 'Pwason Fre (Liv)', target: 'restaurant', purchasePrice: 400, stock: 10, minStock: 5, unit: 'liv', imageUrl: '🐟', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'rm6', businessId: 'biz-1', name: 'Kabrit (Liv)', target: 'restaurant', purchasePrice: 450, stock: 8, minStock: 3, unit: 'liv', imageUrl: '🐐', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'rm7', businessId: 'biz-1', name: 'Bannann Peze (Rejim)', target: 'restaurant', purchasePrice: 150, stock: 6, minStock: 3, unit: 'rejim', imageUrl: '🍌', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'rm8', businessId: 'biz-1', name: 'Lambi (Liv)', target: 'restaurant', purchasePrice: 500, stock: 5, minStock: 2, unit: 'liv', imageUrl: '🐚', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },

  // ═══ Restaurant — Menu Items (Plat ki vann) — Lakay Grill & Bar ═══
  { id: 'p11', businessId: 'biz-1', name: 'Akra ak Pikliz', target: 'restaurant', purchasePrice: 80, sellingPrice: 200, stock: 50, minStock: 10, unit: 'pòsyon', imageUrl: '🧆', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p12', businessId: 'biz-1', name: 'Bannann Peze ak Sòs', target: 'restaurant', purchasePrice: 60, sellingPrice: 150, stock: 40, minStock: 10, unit: 'pòsyon', imageUrl: '🍌', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p13', businessId: 'biz-1', name: 'Diri Kole ak Pwa', target: 'restaurant', purchasePrice: 100, sellingPrice: 250, stock: 30, minStock: 5, unit: 'pòsyon', imageUrl: '🍚', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p14', businessId: 'biz-1', name: 'Griot ak Bannann', target: 'restaurant', purchasePrice: 200, sellingPrice: 500, stock: 25, minStock: 5, unit: 'pòsyon', imageUrl: '🍖', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p15', businessId: 'biz-1', name: 'Lambi Boukannen', target: 'restaurant', purchasePrice: 300, sellingPrice: 600, stock: 15, minStock: 5, unit: 'pòsyon', imageUrl: '🐚', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p16', businessId: 'biz-1', name: 'Legim ak Vyann', target: 'restaurant', purchasePrice: 180, sellingPrice: 400, stock: 20, minStock: 5, unit: 'pòsyon', imageUrl: '🥘', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p17', businessId: 'biz-1', name: 'Poisson Gros Sel', target: 'restaurant', purchasePrice: 250, sellingPrice: 600, stock: 15, minStock: 5, unit: 'pòsyon', imageUrl: '🐟', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p18', businessId: 'biz-1', name: 'Poulet Créole', target: 'restaurant', purchasePrice: 180, sellingPrice: 450, stock: 20, minStock: 5, unit: 'pòsyon', imageUrl: '🍗', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p19', businessId: 'biz-1', name: 'Salade Mixte', target: 'restaurant', purchasePrice: 60, sellingPrice: 200, stock: 30, minStock: 10, unit: 'pòsyon', imageUrl: '🥗', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p20', businessId: 'biz-1', name: 'Tassot Kabrit', target: 'restaurant', purchasePrice: 250, sellingPrice: 700, stock: 10, minStock: 3, unit: 'pòsyon', imageUrl: '🥩', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p21', businessId: 'biz-1', name: 'Soup Joumou', target: 'restaurant', purchasePrice: 120, sellingPrice: 350, stock: 20, minStock: 5, unit: 'bòl', imageUrl: '🍲', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },

  // ═══ Bar products — Prestige Lounge ═══
  { id: 'p30', businessId: 'biz-2', name: 'Prestige (Byè)', target: 'bar', purchasePrice: 80, sellingPrice: 150, stock: 72, minStock: 36, unit: 'boutèy', imageUrl: '🍺', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p31', businessId: 'biz-2', name: 'Heineken', target: 'bar', purchasePrice: 100, sellingPrice: 200, stock: 48, minStock: 24, unit: 'boutèy', imageUrl: '🍻', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p32', businessId: 'biz-2', name: 'Coca-Cola', target: 'bar', purchasePrice: 35, sellingPrice: 75, stock: 48, minStock: 24, unit: 'boutèy', imageUrl: '🥤', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p33', businessId: 'biz-2', name: 'Barbancourt', target: 'bar', purchasePrice: 150, sellingPrice: 300, stock: 15, minStock: 6, unit: 'boutèy', imageUrl: '🥃', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p34', businessId: 'biz-2', name: 'Red Bull Vodka', target: 'bar', purchasePrice: 120, sellingPrice: 250, stock: 20, minStock: 10, unit: 'vè', imageUrl: '⚡', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'p35', businessId: 'biz-2', name: 'Whisky Jack Daniels', target: 'bar', purchasePrice: 350, sellingPrice: 700, stock: 6, minStock: 2, unit: 'boutèy', imageUrl: '🥃', isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
];

// ---------------------- STAFF ----------------------

export const mockStaff: Staff[] = [
  { id: 'st1', businessId: 'biz-1', firstName: 'Marie', lastName: 'Joseph', email: 'marie@apt.com', phone: '+509 3456 7890', role: 'cashier', isActive: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'st2', businessId: 'biz-1', firstName: 'Jean', lastName: 'Baptiste', email: 'jean@apt.com', phone: '+509 3789 0123', role: 'cashier', isActive: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'st3', businessId: 'biz-1', firstName: 'Roseline', lastName: 'Clerge', email: 'roseline@apt.com', phone: '+509 3012 3456', role: 'cook', isActive: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'st4', businessId: 'biz-1', firstName: 'Pierre', lastName: 'Louis', email: 'pierre@apt.com', phone: '+509 3345 6789', role: 'waiter', isActive: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'st5', businessId: 'biz-1', firstName: 'Claudette', lastName: 'Duval', email: 'claudette@apt.com', phone: '+509 3678 9012', role: 'cook', isActive: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'st6', businessId: 'biz-2', firstName: 'Sandra', lastName: 'Michel', email: 'sandra@apt.com', phone: '+509 3901 2345', role: 'cashier', isActive: true, createdAt: new Date(), updatedAt: new Date() },
  { id: 'st7', businessId: 'biz-2', firstName: 'Frantz', lastName: 'Exil', email: 'frantz@apt.com', phone: '+509 3234 5678', role: 'cashier', isActive: true, createdAt: new Date(), updatedAt: new Date() },
];

// ---------------------- RECEIPTS ----------------------

function generateReceipts(businessId: string, count: number): Receipt[] {
  const names = ['Jean-Marc Pierre', 'Marie Desrosiers', 'Patrick Belizaire', 'Sophia Charles', 'Ricardo Blanc', 'Fabienne Paul'];
  const products = businessId === 'biz-1'
    ? ['Griot ak Bannann', 'Prestige', 'Pwason Gro Sèl', 'Coca-Cola', 'Tassot Kabrit', 'Barbancourt']
    : ['Prestige', 'Heineken', 'Coca-Cola', 'Barbancourt', 'Red Bull Vodka'];
  const prices = businessId === 'biz-1'
    ? [500, 150, 600, 75, 700, 300]
    : [150, 200, 75, 300, 250];

  const receipts: Receipt[] = [];
  for (let i = 0; i < count; i++) {
    const itemCount = Math.floor(Math.random() * 4) + 1;
    const items = [];
    let subtotal = 0;
    for (let j = 0; j < itemCount; j++) {
      const idx = Math.floor(Math.random() * products.length);
      const qty = Math.floor(Math.random() * 3) + 1;
      const total = prices[idx] * qty;
      subtotal += total;
      items.push({ name: products[idx], quantity: qty, unitPrice: prices[idx], total });
    }
    const tax = Math.round(subtotal * 0.1);
    const date = new Date('2026-03-03');
    date.setHours(8 + Math.floor(Math.random() * 14), Math.floor(Math.random() * 60));
    receipts.push({
      id: `r-${businessId}-${i}`,
      businessId,
      orderNumber: `ORD-${String(1000 + i)}`,
      items,
      subtotal,
      tax,
      total: subtotal + tax,
      paymentMethod: ['cash', 'card', 'mobile_money'][Math.floor(Math.random() * 3)],
      cashierId: `st${Math.floor(Math.random() * 2) + 1}`,
      cashierName: names[Math.floor(Math.random() * 3)],
      isPrinted: Math.random() > 0.15,
      createdAt: date,
    });
  }
  return receipts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export const mockReceipts: Receipt[] = [
  ...generateReceipts('biz-1', 45),
  ...generateReceipts('biz-2', 28),
];

// ---------------------- EXPENSES ----------------------

export const mockExpenses: Expense[] = [
  { id: 'e1', businessId: 'biz-1', amount: 15000, category: 'ingredient', description: 'Acha vyann ak legim nan mache', date: new Date('2026-03-03'), addedBy: 'admin', createdAt: new Date() },
  { id: 'e2', businessId: 'biz-1', amount: 25000, category: 'salary', description: 'Salè semèn Roseline (kizinyè)', date: new Date('2026-03-01'), addedBy: 'admin', createdAt: new Date() },
  { id: 'e3', businessId: 'biz-1', amount: 8000, category: 'utility', description: 'Fakti EDH mwa Fevriye', date: new Date('2026-02-28'), addedBy: 'admin', createdAt: new Date() },
  { id: 'e4', businessId: 'biz-1', amount: 5000, category: 'maintenance', description: 'Reparasyon frijidè', date: new Date('2026-03-02'), addedBy: 'admin', createdAt: new Date() },
  { id: 'e5', businessId: 'biz-1', amount: 15000, category: 'rent', description: 'Lwaye mwa Mas', date: new Date('2026-03-01'), addedBy: 'admin', createdAt: new Date() },
  { id: 'e6', businessId: 'biz-2', amount: 12000, category: 'ingredient', description: 'Kòmand bwason nan distribitè', date: new Date('2026-03-03'), addedBy: 'admin', createdAt: new Date() },
  { id: 'e7', businessId: 'biz-2', amount: 20000, category: 'salary', description: 'Salè semèn anplwaye yo', date: new Date('2026-03-01'), addedBy: 'admin', createdAt: new Date() },
];

// ---------------------- GLOBAL SUMMARY ----------------------

export function getGlobalSummary() {
  let totalRevenue = 0;
  let totalExpenses = 0;
  let totalOrders = 0;

  for (const biz of mockBusinesses) {
    const stats = mockBusinessStats[biz.id];
    if (stats) {
      totalRevenue += stats.totalRevenue;
      totalExpenses += stats.totalExpenses;
      totalOrders += stats.totalOrders;
    }
  }

  return {
    totalRevenue,
    totalExpenses,
    netProfit: totalRevenue - totalExpenses,
    totalOrders,
    totalBusinesses: mockBusinesses.length,
    monthlyRevenue: [
      { month: 'Okt', amount: 210000 },
      { month: 'Nov', amount: 245000 },
      { month: 'Des', amount: 320000 },
      { month: 'Jan', amount: 275000 },
      { month: 'Fev', amount: 258000 },
      { month: 'Mas', amount: 281700 },
    ],
  };
}
