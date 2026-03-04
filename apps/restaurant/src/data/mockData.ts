// ============================================================
// APT Restaurant (Kizin) - Mock Data
// Done pou afiche kòmand ki antre nan kizin
// ============================================================

export interface KitchenOrder {
  id: string;
  orderNumber: string;
  tableNumber: number | null;
  tabName: string | null;
  waiterName: string | null;
  source: 'cashier' | 'tablet';
  items: KitchenOrderItem[];
  createdAt: string;
  status: 'new' | 'in_progress' | 'completed';
}

export interface KitchenOrderItem {
  id: string;
  name: string;
  quantity: number;
  notes: string;
  status: 'pending' | 'preparing' | 'ready';
  imageUrl: string;
}

export const mockKitchenOrders: KitchenOrder[] = [
  {
    id: 'ko-1',
    orderNumber: 'KZ-001',
    tableNumber: 3,
    tabName: 'Tab 3',
    waiterName: 'Pierre',
    source: 'tablet',
    status: 'new',
    createdAt: new Date(Date.now() - 3 * 60000).toISOString(),
    items: [
      { id: 'ki-1', name: 'Griot ak Bannann', quantity: 2, notes: '', status: 'pending', imageUrl: '🍖' },
      { id: 'ki-2', name: 'Diri Djon Djon', quantity: 2, notes: 'San piman', status: 'pending', imageUrl: '🍚' },
    ],
  },
  {
    id: 'ko-2',
    orderNumber: 'KZ-002',
    tableNumber: 5,
    tabName: 'Tab 5',
    waiterName: 'Marie',
    source: 'cashier',
    status: 'in_progress',
    createdAt: new Date(Date.now() - 12 * 60000).toISOString(),
    items: [
      { id: 'ki-3', name: 'Tassot Kabrit', quantity: 1, notes: '', status: 'preparing', imageUrl: '🥩' },
      { id: 'ki-4', name: 'Poisson Gros Sel', quantity: 1, notes: 'Bien cuit', status: 'pending', imageUrl: '🐟' },
      { id: 'ki-5', name: 'Salade', quantity: 2, notes: '', status: 'ready', imageUrl: '🥗' },
    ],
  },
  {
    id: 'ko-3',
    orderNumber: 'KZ-003',
    tableNumber: 1,
    tabName: 'Tab 1',
    waiterName: 'Jean',
    source: 'tablet',
    status: 'in_progress',
    createdAt: new Date(Date.now() - 20 * 60000).toISOString(),
    items: [
      { id: 'ki-6', name: 'Soup Joumou', quantity: 3, notes: '', status: 'ready', imageUrl: '🍲' },
      { id: 'ki-7', name: 'Legim', quantity: 2, notes: '', status: 'ready', imageUrl: '🥘' },
    ],
  },
  {
    id: 'ko-4',
    orderNumber: 'KZ-004',
    tableNumber: 7,
    tabName: 'Tab 7',
    waiterName: null,
    source: 'cashier',
    status: 'new',
    createdAt: new Date(Date.now() - 1 * 60000).toISOString(),
    items: [
      { id: 'ki-8', name: 'Pwason Boukannen', quantity: 1, notes: 'Ak bannann peze', status: 'pending', imageUrl: '🐠' },
      { id: 'ki-9', name: 'Riz ak Pwa', quantity: 1, notes: '', status: 'pending', imageUrl: '🍛' },
    ],
  },
];
