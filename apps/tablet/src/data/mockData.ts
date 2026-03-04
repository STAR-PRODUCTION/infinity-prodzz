// ============================================================
// APT Tablet (Meni) - Mock Data Konplè
// Pwodwi soti nan DB a, konfigirasyon tab, kòmand tracking
// ============================================================

import type { Product, BusinessSettings } from '@apt/types';

// ──────────────────────────────────────────────────
// KONFIGIRASYON BIZNIS (oneTab vs manyTab)
// multiTab=true  → sèvè ka chanje tab lib
// multiTab=false → sèl yon tab (kliyan itilize tablèt la dirèk)
// ──────────────────────────────────────────────────

export const businessConfig: BusinessSettings = {
  multiTab: true, // Chanje sa pou teste mode oneTab
  currency: 'HTG',
  taxRate: 0.10,
};

export const BUSINESS_NAME = 'Lakay Grill & Bar';
export const BUSINESS_ID = 'biz-1';

// ──────────────────────────────────────────────────
// TABLES
// ──────────────────────────────────────────────────

export const TABLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// ──────────────────────────────────────────────────
// KATEGORI MENI
// ──────────────────────────────────────────────────

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
  target: 'bar' | 'restaurant' | 'both';
}

export const menuCategories: MenuCategory[] = [
  { id: 'cat-1', name: 'Bwason', icon: '🍹', target: 'bar' },
  { id: 'cat-2', name: 'Byè', icon: '🍺', target: 'bar' },
  { id: 'cat-3', name: 'Likè', icon: '🥃', target: 'bar' },
  { id: 'cat-4', name: 'Vyann', icon: '🥩', target: 'restaurant' },
  { id: 'cat-5', name: 'Pwason & Fwi de Mè', icon: '🐟', target: 'restaurant' },
  { id: 'cat-6', name: 'Akonpanman', icon: '🍚', target: 'restaurant' },
  { id: 'cat-7', name: 'Soup & Bouyon', icon: '🍲', target: 'restaurant' },
  { id: 'cat-8', name: 'Desè', icon: '🍰', target: 'restaurant' },
];

// ──────────────────────────────────────────────────
// PWODWI (simu DB) - itilize tip Product ak pri afiche
// ──────────────────────────────────────────────────

export interface MenuProduct extends Product {
  categoryId: string;
  description: string;
}

export const menuProducts: MenuProduct[] = [
  // ═══ BAR: Bwason (IDs match admin) ═══
  { id: 'p2',  businessId: BUSINESS_ID, name: 'Coca-Cola',           target: 'bar',        purchasePrice: 35,  sellingPrice: 75,   stock: 48, minStock: 24, unit: 'boutèy', imageUrl: '🥤', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-1', description: 'Bwason gazeuz klastik' },
  { id: 'p5',  businessId: BUSINESS_ID, name: 'Sprite',              target: 'bar',        purchasePrice: 35,  sellingPrice: 75,   stock: 36, minStock: 24, unit: 'boutèy', imageUrl: '🧃', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-1', description: 'Lemon-lime rafresisan' },
  { id: 'p6',  businessId: BUSINESS_ID, name: 'Dlo Culligan',        target: 'bar',        purchasePrice: 15,  sellingPrice: 50,   stock: 60, minStock: 24, unit: 'boutèy', imageUrl: '💧', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-1', description: 'Dlo natirèl' },
  { id: 'p40', businessId: BUSINESS_ID, name: 'Ji Natirèl',          target: 'bar',        purchasePrice: 75,  sellingPrice: 200,  stock: 20, minStock: 10, unit: 'vè',     imageUrl: '🍊', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-1', description: 'Ji fre jou a' },
  { id: 'p8',  businessId: BUSINESS_ID, name: 'Jus Tampico',         target: 'bar',        purchasePrice: 50,  sellingPrice: 100,  stock: 30, minStock: 12, unit: 'boutèy', imageUrl: '🧃', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-1', description: 'Ji sitrik' },

  // ═══ BAR: Byè (IDs match admin) ═══
  { id: 'p1',  businessId: BUSINESS_ID, name: 'Prestige (Byè)',      target: 'bar',        purchasePrice: 80,  sellingPrice: 150,  stock: 48, minStock: 24, unit: 'boutèy', imageUrl: '🍺', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-2', description: 'Byè nasyonal Ayiti' },
  { id: 'p4',  businessId: BUSINESS_ID, name: 'Heineken',            target: 'bar',        purchasePrice: 100, sellingPrice: 200,  stock: 30, minStock: 12, unit: 'boutèy', imageUrl: '🍻', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-2', description: 'Byè olandez klasik' },
  { id: 'p41', businessId: BUSINESS_ID, name: 'Corona',              target: 'bar',        purchasePrice: 120, sellingPrice: 350,  stock: 0,  minStock: 12, unit: 'boutèy', imageUrl: '🍺', isAvailable: false, createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-2', description: 'Byè meksiken — pa disponib' },

  // ═══ BAR: Likè (IDs match admin) ═══
  { id: 'p3',  businessId: BUSINESS_ID, name: 'Barbancourt 5 Etoile',target: 'bar',        purchasePrice: 150, sellingPrice: 300,  stock: 8,  minStock: 4,  unit: 'boutèy', imageUrl: '🥃', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-3', description: 'Ronm ayisyen premyòm 8 an' },
  { id: 'p42', businessId: BUSINESS_ID, name: 'Barbancourt 3 Star',  target: 'bar',        purchasePrice: 120, sellingPrice: 250,  stock: 12, minStock: 4,  unit: 'boutèy', imageUrl: '🥃', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-3', description: 'Ronm ayisyen 4 an' },
  { id: 'p7',  businessId: BUSINESS_ID, name: 'Red Bull',            target: 'bar',        purchasePrice: 80,  sellingPrice: 150,  stock: 18, minStock: 12, unit: 'kann',   imageUrl: '⚡', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-3', description: 'Bwason enèji' },
  { id: 'p10', businessId: BUSINESS_ID, name: 'Whisky Jack Daniels', target: 'bar',        purchasePrice: 350, sellingPrice: 700,  stock: 6,  minStock: 2,  unit: 'boutèy', imageUrl: '🥃', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-3', description: 'Whisky ameriken' },

  // ═══ RESTAURANT: Vyann (IDs match admin) ═══
  { id: 'p14', businessId: BUSINESS_ID, name: 'Griot ak Bannann',    target: 'restaurant', purchasePrice: 200, sellingPrice: 500,  stock: 30, minStock: 5,  unit: 'plat',   imageUrl: '🍖', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-4', description: 'Griot pòk fri ak bannann peze' },
  { id: 'p20', businessId: BUSINESS_ID, name: 'Tassot Kabrit',       target: 'restaurant', purchasePrice: 250, sellingPrice: 700,  stock: 20, minStock: 5,  unit: 'plat',   imageUrl: '🥩', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-4', description: 'Vyann kabrit fri avèk pikliz' },
  { id: 'p18', businessId: BUSINESS_ID, name: 'Poulet Créole',       target: 'restaurant', purchasePrice: 180, sellingPrice: 450,  stock: 25, minStock: 5,  unit: 'plat',   imageUrl: '🍗', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-4', description: 'Poul nan sos kreòl ak diri' },
  { id: 'p43', businessId: BUSINESS_ID, name: 'Boulèt ak Sòs',      target: 'restaurant', purchasePrice: 150, sellingPrice: 450,  stock: 15, minStock: 5,  unit: 'plat',   imageUrl: '🧆', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-4', description: 'Boulèt vyann ak sos tomat' },

  // ═══ RESTAURANT: Pwason & Fwi de Mè (IDs match admin) ═══
  { id: 'p17', businessId: BUSINESS_ID, name: 'Poisson Gros Sel',    target: 'restaurant', purchasePrice: 250, sellingPrice: 600,  stock: 15, minStock: 5,  unit: 'plat',   imageUrl: '🐟', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-5', description: 'Pwason fre nan sèl gwo' },
  { id: 'p44', businessId: BUSINESS_ID, name: 'Pwason Boukannen',    target: 'restaurant', purchasePrice: 250, sellingPrice: 550,  stock: 15, minStock: 5,  unit: 'plat',   imageUrl: '🐠', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-5', description: 'Pwason boukannen sou chabon' },
  { id: 'p15', businessId: BUSINESS_ID, name: 'Lambi Boukannen',     target: 'restaurant', purchasePrice: 300, sellingPrice: 600,  stock: 10, minStock: 3,  unit: 'plat',   imageUrl: '🐚', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-5', description: 'Lanbi nan sos kreòl ak epis' },
  { id: 'p45', businessId: BUSINESS_ID, name: 'Kribich',             target: 'restaurant', purchasePrice: 350, sellingPrice: 1000, stock: 8,  minStock: 3,  unit: 'plat',   imageUrl: '🦐', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-5', description: 'Kribich nan sos bè ak lay' },

  // ═══ RESTAURANT: Akonpanman (IDs match admin) ═══
  { id: 'p46', businessId: BUSINESS_ID, name: 'Diri Djon Djon',      target: 'restaurant', purchasePrice: 80,  sellingPrice: 300,  stock: 30, minStock: 10, unit: 'plat',   imageUrl: '🍚', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-6', description: 'Diri nwa ak djondjon natirèl' },
  { id: 'p13', businessId: BUSINESS_ID, name: 'Diri Kole ak Pwa',    target: 'restaurant', purchasePrice: 100, sellingPrice: 250,  stock: 40, minStock: 10, unit: 'plat',   imageUrl: '🍛', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-6', description: 'Diri ak pwa nwa tradisyonèl' },
  { id: 'p12', businessId: BUSINESS_ID, name: 'Bannann Peze ak Sòs', target: 'restaurant', purchasePrice: 60,  sellingPrice: 150,  stock: 50, minStock: 10, unit: 'pòsyon', imageUrl: '🍌', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-6', description: 'Bannann fri ak presyon' },
  { id: 'p19', businessId: BUSINESS_ID, name: 'Salade Mixte',        target: 'restaurant', purchasePrice: 60,  sellingPrice: 200,  stock: 30, minStock: 10, unit: 'plat',   imageUrl: '🥗', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-6', description: 'Salade fre ak legim lokal' },
  { id: 'p47', businessId: BUSINESS_ID, name: 'Pikliz',              target: 'restaurant', purchasePrice: 20,  sellingPrice: 100,  stock: 40, minStock: 10, unit: 'pòsyon', imageUrl: '🌶️', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-6', description: 'Pikliz pike tradisyonèl' },

  // ═══ RESTAURANT: Soup & Bouyon (IDs match admin) ═══
  { id: 'p21', businessId: BUSINESS_ID, name: 'Soup Joumou',         target: 'restaurant', purchasePrice: 120, sellingPrice: 350,  stock: 20, minStock: 5,  unit: 'bòl',    imageUrl: '🍲', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-7', description: 'Soup joumou tradisyonèl' },
  { id: 'p48', businessId: BUSINESS_ID, name: 'Bouyon',              target: 'restaurant', purchasePrice: 150, sellingPrice: 400,  stock: 15, minStock: 5,  unit: 'bòl',    imageUrl: '🥣', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-7', description: 'Bouyon vyann ak legim konplè' },

  // ═══ RESTAURANT: Desè ═══
  { id: 'p49', businessId: BUSINESS_ID, name: 'Pain Patate',         target: 'restaurant', purchasePrice: 80,  sellingPrice: 250,  stock: 20, minStock: 5,  unit: 'mòso',   imageUrl: '🍰', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-8', description: 'Pen patat dous tradisyonèl' },
  { id: 'p50', businessId: BUSINESS_ID, name: 'Douce Makòs',         target: 'restaurant', purchasePrice: 40,  sellingPrice: 150,  stock: 30, minStock: 10, unit: 'mòso',   imageUrl: '🍬', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-8', description: 'Dous tradisyonèl ayisyen' },
  { id: 'p51', businessId: BUSINESS_ID, name: 'Flan Kokoya',         target: 'restaurant', purchasePrice: 60,  sellingPrice: 200,  stock: 15, minStock: 5,  unit: 'pòsyon', imageUrl: '🍮', isAvailable: true,  createdAt: new Date(), updatedAt: new Date(), categoryId: 'cat-8', description: 'Flan kokoye ak karamèl' },
];

// ──────────────────────────────────────────────────
// ORDER ITEM TYPES POU TABLET
// ──────────────────────────────────────────────────

export type TabletItemDeliveryStatus =
  | 'waiting_validation'    // Kesye poko valide
  | 'validated'             // Kesye valide — pou bar: dispon pou livrezon
  | 'sent_to_kitchen'       // Voye nan kizin (restoran sèlman)
  | 'preparing'             // Kizin ap prepare (restoran)
  | 'ready'                 // Atik prè (restoran)
  | 'delivered'             // Livre bay kliyan
  | 'cancelled';            // Anile

export interface TabletOrderItem {
  id: string;
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  total: number;
  target: 'bar' | 'restaurant';
  notes: string;
  imageUrl: string;
  deliveryStatus: TabletItemDeliveryStatus;
  deliveryStatusUpdatedAt: Date;
}

export type TabletOrderStatus =
  | 'draft'                 // Ap konstwi kòmand lan
  | 'sent'                  // Voye bay kès
  | 'validated'             // Kès valide
  | 'partially_delivered'   // Kèk atik livre (ba pa egzanp), rete genyen
  | 'fully_delivered'       // Tout atik livre
  | 'paid'                  // Peye (resi konplè)
  | 'cancelled';

export interface TabletOrder {
  id: string;
  orderNumber: string;
  tableNumber: number;
  tabName: string;
  waiterName: string;
  items: TabletOrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: TabletOrderStatus;
  createdAt: Date;
  updatedAt: Date;
  validatedAt?: Date;
  paidAt?: Date;
  lastDeliveryReminder?: Date;
}

// ──────────────────────────────────────────────────
// MOCK ORDERS (TRACKING DEMO)
// ──────────────────────────────────────────────────

export const mockActiveOrders: TabletOrder[] = [
  {
    id: 'ord-demo-1',
    orderNumber: 'CMD-2001',
    tableNumber: 3,
    tabName: 'Tab 3',
    waiterName: 'Pierre',
    subtotal: 950,
    tax: 95,
    total: 1045,
    status: 'partially_delivered',
    createdAt: new Date(Date.now() - 25 * 60000),
    updatedAt: new Date(Date.now() - 5 * 60000),
    validatedAt: new Date(Date.now() - 20 * 60000),
    items: [
      {
        id: 'oi-1', productId: 'p1', name: 'Prestige (Byè)', quantity: 3, unitPrice: 150, total: 450,
        target: 'bar', notes: '', imageUrl: '🍺',
        deliveryStatus: 'delivered',
        deliveryStatusUpdatedAt: new Date(Date.now() - 18 * 60000),
      },
      {
        id: 'oi-2', productId: 'p14', name: 'Griot ak Bannann', quantity: 1, unitPrice: 500, total: 500,
        target: 'restaurant', notes: '', imageUrl: '🍖',
        deliveryStatus: 'preparing',
        deliveryStatusUpdatedAt: new Date(Date.now() - 10 * 60000),
      },
    ],
  },
  {
    id: 'ord-demo-2',
    orderNumber: 'CMD-2002',
    tableNumber: 5,
    tabName: 'Tab 5',
    waiterName: 'Marie',
    subtotal: 1850,
    tax: 185,
    total: 2035,
    status: 'validated',
    createdAt: new Date(Date.now() - 10 * 60000),
    updatedAt: new Date(Date.now() - 7 * 60000),
    validatedAt: new Date(Date.now() - 7 * 60000),
    items: [
      {
        id: 'oi-4', productId: 'p17', name: 'Poisson Gros Sel', quantity: 1, unitPrice: 600, total: 600,
        target: 'restaurant', notes: 'Bien cuit', imageUrl: '🐟',
        deliveryStatus: 'sent_to_kitchen',
        deliveryStatusUpdatedAt: new Date(Date.now() - 7 * 60000),
      },
      {
        id: 'oi-5', productId: 'p13', name: 'Diri Kole ak Pwa', quantity: 2, unitPrice: 250, total: 500,
        target: 'restaurant', notes: '', imageUrl: '🍛',
        deliveryStatus: 'sent_to_kitchen',
        deliveryStatusUpdatedAt: new Date(Date.now() - 7 * 60000),
      },
      {
        id: 'oi-6', productId: 'p4', name: 'Heineken', quantity: 2, unitPrice: 200, total: 400,
        target: 'bar', notes: '', imageUrl: '🍻',
        deliveryStatus: 'validated',
        deliveryStatusUpdatedAt: new Date(Date.now() - 7 * 60000),
      },
      {
        id: 'oi-7', productId: 'p3', name: 'Barbancourt 5 Etoile', quantity: 1, unitPrice: 300, total: 300,
        target: 'bar', notes: 'Sou glas', imageUrl: '🥃',
        deliveryStatus: 'validated',
        deliveryStatusUpdatedAt: new Date(Date.now() - 7 * 60000),
      },
    ],
  },
];

// Helper: gen ID inik
let idCounter = 100;
export function generateId(): string {
  return `id-${Date.now()}-${idCounter++}`;
}

export function generateOrderNumber(): string {
  return `CMD-${Math.floor(1000 + Math.random() * 9000)}`;
}
