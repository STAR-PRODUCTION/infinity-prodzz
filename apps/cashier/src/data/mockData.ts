// ============================================================
// APT Cashier - Mock Data (Done fiktif pou devlopman)
// Done sa yo ap ranplase ak done reyèl nan Firebase
// ============================================================

import type {
  Product,
  CashierInvitation,
  CashierSession,
  PendingOrder,
  CashierDailyStats,
} from '@apt/types';

// ---------------------- INVITATIONS ----------------------

export const mockInvitations: CashierInvitation[] = [
  {
    id: 'inv-1',
    email: 'marie@apt.com',
    businessId: 'biz-1',
    businessName: 'Lakay Grill & Bar',
    businessType: 'bar_resto',
    role: 'cashier',
    invitedBy: 'admin-1',
    isAccepted: false,
    createdAt: new Date('2026-02-20'),
  },
  {
    id: 'inv-2',
    email: 'marie@apt.com',
    businessId: 'biz-2',
    businessName: 'Prestige Lounge',
    businessType: 'bar',
    role: 'cashier',
    invitedBy: 'admin-1',
    isAccepted: false,
    createdAt: new Date('2026-02-25'),
  },
  {
    id: 'inv-3',
    email: 'jean@apt.com',
    businessId: 'biz-1',
    businessName: 'Lakay Grill & Bar',
    businessType: 'bar_resto',
    role: 'cashier',
    invitedBy: 'admin-1',
    isAccepted: true,
    acceptedAt: new Date('2026-03-01'),
    createdAt: new Date('2026-02-15'),
  },
];

// ---------------------- PRODUCTS (matches admin IDs) ----------------------

export const mockCashierProducts: Product[] = [
  // ═══ Bar products (IDs match admin) ═══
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

  // ═══ Restaurant products — plats (IDs match admin) ═══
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
];

// ---------------------- PENDING ORDERS (unfinished) ----------------------

export const mockPendingOrders: PendingOrder[] = [
  {
    id: 'po-1',
    businessId: 'biz-1',
    orderNumber: 'CMD-1001',
    tableNumber: 3,
    tabName: 'Tab 3',
    items: [
      { productId: 'p14', name: 'Griot ak Bannann', target: 'restaurant', quantity: 2, unitPrice: 500, total: 1000, kitchenStatus: 'preparing' },
      { productId: 'p1', name: 'Prestige (Byè)', target: 'bar', quantity: 3, unitPrice: 150, total: 450 },
    ],
    subtotal: 1450,
    tax: 145,
    total: 1595,
    status: 'preparing',
    waiterId: 'w1',
    waiterName: 'Pierre Louis',
    createdAt: new Date('2026-03-03T11:30:00'),
    updatedAt: new Date('2026-03-03T11:35:00'),
  },
  {
    id: 'po-2',
    businessId: 'biz-1',
    orderNumber: 'CMD-1002',
    tableNumber: 7,
    tabName: 'Tab 7',
    items: [
      { productId: 'p17', name: 'Poisson Gros Sel', target: 'restaurant', quantity: 1, unitPrice: 600, total: 600, kitchenStatus: 'ready' },
      { productId: 'p13', name: 'Diri Kole ak Pwa', target: 'restaurant', quantity: 1, unitPrice: 250, total: 250, kitchenStatus: 'ready' },
      { productId: 'p2', name: 'Coca-Cola', target: 'bar', quantity: 2, unitPrice: 75, total: 150 },
    ],
    subtotal: 1000,
    tax: 100,
    total: 1100,
    status: 'ready',
    waiterId: 'w1',
    waiterName: 'Pierre Louis',
    createdAt: new Date('2026-03-03T12:00:00'),
    updatedAt: new Date('2026-03-03T12:25:00'),
  },
  {
    id: 'po-3',
    businessId: 'biz-1',
    orderNumber: 'CMD-1003',
    tableNumber: 1,
    tabName: 'Tab 1',
    items: [
      { productId: 'p4', name: 'Heineken', target: 'bar', quantity: 4, unitPrice: 200, total: 800 },
      { productId: 'p3', name: 'Barbancourt 5 Etoile', target: 'bar', quantity: 1, unitPrice: 300, total: 300 },
    ],
    subtotal: 1100,
    tax: 110,
    total: 1210,
    status: 'pending',
    waiterId: 'w2',
    waiterName: 'Claudette Duval',
    createdAt: new Date('2026-03-03T12:15:00'),
    updatedAt: new Date('2026-03-03T12:15:00'),
  },
  {
    id: 'po-4',
    businessId: 'biz-1',
    orderNumber: 'CMD-1004',
    tableNumber: 5,
    tabName: 'Tab 5',
    items: [
      { productId: 'p20', name: 'Tassot Kabrit', target: 'restaurant', quantity: 1, unitPrice: 700, total: 700, kitchenStatus: 'pending' },
      { productId: 'p19', name: 'Salade Mixte', target: 'restaurant', quantity: 1, unitPrice: 200, total: 200, kitchenStatus: 'pending' },
      { productId: 'p1', name: 'Prestige (Byè)', target: 'bar', quantity: 2, unitPrice: 150, total: 300 },
    ],
    subtotal: 1200,
    tax: 120,
    total: 1320,
    status: 'pending',
    cashierId: 'c1',
    waiterId: 'w1',
    waiterName: 'Pierre Louis',
    createdAt: new Date('2026-03-03T12:30:00'),
    updatedAt: new Date('2026-03-03T12:30:00'),
  },
];

// ---------------------- DAILY STATS ----------------------

export const mockDailyStats: CashierDailyStats = {
  totalSales: 42350,
  totalOrders: 28,
  totalItems: 87,
  cashTotal: 25400,
  cardTotal: 10250,
  mobileTotal: 6700,
  topProducts: [
    { name: 'Prestige (Byè)', qty: 24, revenue: 3600 },
    { name: 'Griot ak Bannann', qty: 12, revenue: 6000 },
    { name: 'Coca-Cola', qty: 18, revenue: 1350 },
    { name: 'Heineken', qty: 15, revenue: 3000 },
    { name: 'Poisson Gros Sel', qty: 8, revenue: 4800 },
    { name: 'Tassot Kabrit', qty: 5, revenue: 3500 },
    { name: 'Barbancourt 5 Etoile', qty: 10, revenue: 3000 },
  ],
  hourlySales: [
    { hour: '8h', amount: 1200 },
    { hour: '9h', amount: 2400 },
    { hour: '10h', amount: 3800 },
    { hour: '11h', amount: 6500 },
    { hour: '12h', amount: 8200 },
    { hour: '13h', amount: 7100 },
    { hour: '14h', amount: 4500 },
    { hour: '15h', amount: 3200 },
    { hour: '16h', amount: 2800 },
    { hour: '17h', amount: 2650 },
  ],
};

// ---------------------- COMPLETED RECEIPTS ----------------------

export function getCompletedReceipts(count: number) {
  const products = mockCashierProducts;
  const receipts = [];
  for (let i = 0; i < count; i++) {
    const itemCount = Math.floor(Math.random() * 4) + 1;
    const items = [];
    let subtotal = 0;
    for (let j = 0; j < itemCount; j++) {
      const prod = products[Math.floor(Math.random() * products.length)];
      const qty = Math.floor(Math.random() * 3) + 1;
      const price = prod.sellingPrice || prod.purchasePrice * 2;
      const total = price * qty;
      subtotal += total;
      items.push({ name: prod.name, quantity: qty, unitPrice: price, total });
    }
    const tax = Math.round(subtotal * 0.1);
    const date = new Date('2026-03-03');
    date.setHours(8 + Math.floor(Math.random() * 10), Math.floor(Math.random() * 60));
    receipts.push({
      id: `cr-${i}`,
      orderNumber: `VNT-${1000 + i}`,
      items,
      subtotal,
      tax,
      total: subtotal + tax,
      paymentMethod: ['cash', 'card', 'mobile_money'][Math.floor(Math.random() * 3)] as string,
      time: date,
    });
  }
  return receipts.sort((a, b) => b.time.getTime() - a.time.getTime());
}
