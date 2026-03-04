// ============================================================
// APT Hotel - Types & Mock Data Konplè
// Tip chanm Ayiti: Nuit, Kout dire (CD), Long séjour
// Tarif, chanm, kliyan, rezèvasyon, konsòmasyon
// ============================================================

// ──────────────────────────────────────────────────
// ENUMS & TYPES
// ──────────────────────────────────────────────────

export type StayType = 'nuit' | 'courte_duree' | 'long_sejour';

export type RoomCategory = 'standard' | 'deluxe' | 'suite' | 'vip' | 'economy';

export type HotelRoomStatus =
  | 'disponib'      // Chanm lib
  | 'okipe'         // Gen kliyan ladan
  | 'antreti'       // Netwayaj oswa reparasyon
  | 'bloke'         // Reserve / pa aksesib
  | 'ekspire';      // Kout dire: tan fini, kliyan poko soti

export type CheckInStatus =
  | 'checked_in'
  | 'checked_out'
  | 'overstay'      // Depase tan
  | 'extended';     // Pwolongman

export type HotelPaymentMethod = 'cash_htg' | 'cash_usd' | 'moncash' | 'natcash' | 'virement' | 'credit';

// ──────────────────────────────────────────────────
// CHANM (Room)
// ──────────────────────────────────────────────────

export interface RoomRate {
  nuit: number;              // 12h+ (nwit konplè)
  cd_1h: number;             // Kout dire 1h
  cd_2h: number;             // Kout dire 2h
  cd_3h: number;             // Kout dire 3h
  cd_extra_hour: number;     // Chak lè siplemantè apre
  weekend: number;           // Tarif fds / jou fèt
  long_sejour_daily: number; // Tarif pa jou pou long séjour
}

export interface HotelRoom {
  id: string;
  roomNumber: string;
  category: RoomCategory;
  floor: number;
  building: string;
  rates: RoomRate;
  status: HotelRoomStatus;
  capacity: number;
  amenities: string[];
  description: string;
  images: string[];  // Emoji pou mock
  hasAC: boolean;
  hasTV: boolean;
  hasWifi: boolean;
  hasBathroom: boolean;
  // Okupasyon aktyèl
  currentReservationId?: string;
}

// ──────────────────────────────────────────────────
// KLIYAN (Guest)
// ──────────────────────────────────────────────────

export interface HotelGuest {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  idNumber?: string;
  idType?: 'CIN' | 'passport' | 'permis' | 'other';
  nationality: string;
  isVIP: boolean;
  isRegular: boolean;
  isBlocked: boolean;
  blockedReason?: string;
  totalVisits: number;
  totalSpent: number;
  notes?: string;
  createdAt: Date;
}

// ──────────────────────────────────────────────────
// REZÈVASYON / CHECK-IN
// ──────────────────────────────────────────────────

export interface RoomConsumptionItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  total: number;
  category: 'bar' | 'restaurant' | 'room_service' | 'minibar' | 'other';
  addedAt: Date;
  addedBy: string;
}

export interface HotelReservation {
  id: string;
  reservationNumber: string;
  guestId: string;
  guestName: string;
  roomId: string;
  roomNumber: string;
  stayType: StayType;
  // Tan
  checkInTime: Date;
  expectedCheckOutTime: Date;
  actualCheckOutTime?: Date;
  durationHours?: number;        // Pou CD: 1, 2, 3...
  durationNights?: number;       // Pou nwit / long séjour
  // Peman peysaj
  roomCharge: number;
  consumptionTotal: number;
  extraCharges: number;          // Sipliman tan, domaj, etc.
  discount: number;
  tax: number;
  grandTotal: number;
  // Konsòmasyon
  consumptions: RoomConsumptionItem[];
  // Estati
  status: CheckInStatus;
  isPaid: boolean;
  paymentMethod?: HotelPaymentMethod;
  // Ekstra
  numberOfGuests: number;
  specialRequests?: string;
  cashierName: string;
  // Tan pou rapèl
  reminderSentAt?: Date;         // 15min avan tan fini
  extensionCount: number;        // Konbyen fwa yo pwolonje
  createdAt: Date;
  updatedAt: Date;
}

// ──────────────────────────────────────────────────
// HOUSEKEEPING
// ──────────────────────────────────────────────────

export type HousekeepingStatus = 'pending' | 'in_progress' | 'completed';

export interface HousekeepingTask {
  id: string;
  roomId: string;
  roomNumber: string;
  status: HousekeepingStatus;
  requestedBy: string;
  assignedTo?: string;
  notes?: string;
  createdAt: Date;
  completedAt?: Date;
}

// ──────────────────────────────────────────────────
// KONFIGIRASYON OTÈL
// ──────────────────────────────────────────────────

export const HOTEL_CONFIG = {
  name: 'Lakay Inn & Suites',
  address: 'Pétion-Ville, Haïti',
  phone: '+509 3456 7890',
  currency: 'HTG',
  taxRate: 0.10,
  cdWarningMinutes: 15,        // Alèt N minit avan tan fini
  cdOverstayGracePeriod: 10,   // 10min gras avan sipliman
  usdRate: 132,                // Taux de change USD → HTG
  maxDiscount: 20,             // Max % rediksyon kasyè ka bay
};

// ──────────────────────────────────────────────────
// MOCK CHANM (20 chanm sou 3 etaj)
// ──────────────────────────────────────────────────

export const mockRooms: HotelRoom[] = [
  // ═══ ETAJ 1 — Economy & Standard ═══
  { id: 'r-101', roomNumber: '101', category: 'economy',  floor: 1, building: 'Batiman A', capacity: 2, status: 'disponib',
    rates: { nuit: 3000, cd_1h: 800, cd_2h: 1200, cd_3h: 1500, cd_extra_hour: 500, weekend: 3500, long_sejour_daily: 2500 },
    amenities: ['Kabann', 'Ventilateur'], description: 'Chanm ekonomik, ventilateur', images: ['🛏️'],
    hasAC: false, hasTV: false, hasWifi: true, hasBathroom: true },
  { id: 'r-102', roomNumber: '102', category: 'economy',  floor: 1, building: 'Batiman A', capacity: 2, status: 'disponib',
    rates: { nuit: 3000, cd_1h: 800, cd_2h: 1200, cd_3h: 1500, cd_extra_hour: 500, weekend: 3500, long_sejour_daily: 2500 },
    amenities: ['Kabann', 'Ventilateur'], description: 'Chanm ekonomik, ventilateur', images: ['🛏️'],
    hasAC: false, hasTV: false, hasWifi: true, hasBathroom: true },
  { id: 'r-103', roomNumber: '103', category: 'standard', floor: 1, building: 'Batiman A', capacity: 2, status: 'okipe',
    rates: { nuit: 4500, cd_1h: 1200, cd_2h: 1800, cd_3h: 2200, cd_extra_hour: 700, weekend: 5000, long_sejour_daily: 3500 },
    amenities: ['Kabann doub', 'AC', 'TV'], description: 'Chanm standard ak AC', images: ['🛏️'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true, currentReservationId: 'res-1' },
  { id: 'r-104', roomNumber: '104', category: 'standard', floor: 1, building: 'Batiman A', capacity: 2, status: 'antreti',
    rates: { nuit: 4500, cd_1h: 1200, cd_2h: 1800, cd_3h: 2200, cd_extra_hour: 700, weekend: 5000, long_sejour_daily: 3500 },
    amenities: ['Kabann doub', 'AC', 'TV'], description: 'Chanm standard ak AC', images: ['🛏️'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true },
  { id: 'r-105', roomNumber: '105', category: 'standard', floor: 1, building: 'Batiman A', capacity: 3, status: 'disponib',
    rates: { nuit: 5000, cd_1h: 1400, cd_2h: 2000, cd_3h: 2500, cd_extra_hour: 800, weekend: 5500, long_sejour_daily: 4000 },
    amenities: ['2 Kabann', 'AC', 'TV', 'Frigo'], description: 'Standard gran ak 2 kabann', images: ['🛏️'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true },

  // ═══ ETAJ 2 — Standard & Deluxe ═══
  { id: 'r-201', roomNumber: '201', category: 'standard', floor: 2, building: 'Batiman A', capacity: 2, status: 'disponib',
    rates: { nuit: 4500, cd_1h: 1200, cd_2h: 1800, cd_3h: 2200, cd_extra_hour: 700, weekend: 5000, long_sejour_daily: 3500 },
    amenities: ['Kabann doub', 'AC', 'TV'], description: 'Standard etaj 2 ak bèl vi', images: ['🛏️'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true },
  { id: 'r-202', roomNumber: '202', category: 'standard', floor: 2, building: 'Batiman A', capacity: 2, status: 'okipe',
    rates: { nuit: 4500, cd_1h: 1200, cd_2h: 1800, cd_3h: 2200, cd_extra_hour: 700, weekend: 5000, long_sejour_daily: 3500 },
    amenities: ['Kabann doub', 'AC', 'TV'], description: 'Standard etaj 2', images: ['🛏️'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true, currentReservationId: 'res-2' },
  { id: 'r-203', roomNumber: '203', category: 'deluxe',   floor: 2, building: 'Batiman A', capacity: 2, status: 'disponib',
    rates: { nuit: 7000, cd_1h: 2000, cd_2h: 3000, cd_3h: 3800, cd_extra_hour: 1200, weekend: 8000, long_sejour_daily: 5500 },
    amenities: ['King bed', 'AC', 'TV 50"', 'Frigo', 'Balkon'], description: 'Deluxe ak balkon ak vi montay', images: ['🏨'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true },
  { id: 'r-204', roomNumber: '204', category: 'deluxe',   floor: 2, building: 'Batiman A', capacity: 2, status: 'okipe',
    rates: { nuit: 7000, cd_1h: 2000, cd_2h: 3000, cd_3h: 3800, cd_extra_hour: 1200, weekend: 8000, long_sejour_daily: 5500 },
    amenities: ['King bed', 'AC', 'TV 50"', 'Frigo', 'Balkon'], description: 'Deluxe premyòm', images: ['🏨'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true, currentReservationId: 'res-3' },
  { id: 'r-205', roomNumber: '205', category: 'deluxe',   floor: 2, building: 'Batiman A', capacity: 3, status: 'disponib',
    rates: { nuit: 7500, cd_1h: 2200, cd_2h: 3200, cd_3h: 4000, cd_extra_hour: 1300, weekend: 8500, long_sejour_daily: 6000 },
    amenities: ['King bed', 'Kabann siplemantè', 'AC', 'TV 50"', 'Jacuzzi'], description: 'Deluxe gran ak jacuzzi', images: ['🏨'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true },

  // ═══ ETAJ 3 — Suite & VIP ═══
  { id: 'r-301', roomNumber: '301', category: 'suite',    floor: 3, building: 'Batiman A', capacity: 2, status: 'disponib',
    rates: { nuit: 12000, cd_1h: 3500, cd_2h: 5000, cd_3h: 6500, cd_extra_hour: 2000, weekend: 14000, long_sejour_daily: 10000 },
    amenities: ['King bed', 'Salon', 'AC', 'TV 55"', 'Frigo', 'Minibar', 'Balkon'], description: 'Suite lux ak salon prive', images: ['👑'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true },
  { id: 'r-302', roomNumber: '302', category: 'suite',    floor: 3, building: 'Batiman A', capacity: 4, status: 'bloke',
    rates: { nuit: 15000, cd_1h: 4000, cd_2h: 6000, cd_3h: 8000, cd_extra_hour: 2500, weekend: 17000, long_sejour_daily: 12000 },
    amenities: ['2 Kabann King', 'Salon', 'AC', 'TV 65"', 'Jacuzzi', 'Minibar', 'Teras'], description: 'Grand Suite fanmi', images: ['👑'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true },
  { id: 'r-303', roomNumber: '303', category: 'vip',      floor: 3, building: 'Batiman A', capacity: 2, status: 'disponib',
    rates: { nuit: 20000, cd_1h: 6000, cd_2h: 9000, cd_3h: 12000, cd_extra_hour: 3500, weekend: 25000, long_sejour_daily: 16000 },
    amenities: ['King bed Premium', 'Salon VIP', 'AC', 'TV 75"', 'Jacuzzi', 'Minibar aplè', 'Teras prive', 'Room Service 24h'], description: 'Suite Presidentiel VIP', images: ['💎'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true },

  // ═══ EXTRA CHANM ═══
  { id: 'r-106', roomNumber: '106', category: 'economy',  floor: 1, building: 'Batiman B', capacity: 2, status: 'disponib',
    rates: { nuit: 2500, cd_1h: 700, cd_2h: 1000, cd_3h: 1300, cd_extra_hour: 400, weekend: 3000, long_sejour_daily: 2000 },
    amenities: ['Kabann', 'Ventilateur'], description: 'Ekonomi Batiman B', images: ['🛏️'],
    hasAC: false, hasTV: false, hasWifi: true, hasBathroom: true },
  { id: 'r-107', roomNumber: '107', category: 'economy',  floor: 1, building: 'Batiman B', capacity: 2, status: 'disponib',
    rates: { nuit: 2500, cd_1h: 700, cd_2h: 1000, cd_3h: 1300, cd_extra_hour: 400, weekend: 3000, long_sejour_daily: 2000 },
    amenities: ['Kabann', 'Ventilateur'], description: 'Ekonomi Batiman B', images: ['🛏️'],
    hasAC: false, hasTV: false, hasWifi: true, hasBathroom: true },
  { id: 'r-206', roomNumber: '206', category: 'standard', floor: 2, building: 'Batiman B', capacity: 2, status: 'disponib',
    rates: { nuit: 4000, cd_1h: 1100, cd_2h: 1600, cd_3h: 2000, cd_extra_hour: 600, weekend: 4500, long_sejour_daily: 3200 },
    amenities: ['Kabann doub', 'AC', 'TV'], description: 'Standard Batiman B', images: ['🛏️'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true },
  { id: 'r-207', roomNumber: '207', category: 'standard', floor: 2, building: 'Batiman B', capacity: 3, status: 'okipe',
    rates: { nuit: 4500, cd_1h: 1200, cd_2h: 1800, cd_3h: 2200, cd_extra_hour: 700, weekend: 5000, long_sejour_daily: 3500 },
    amenities: ['2 Kabann', 'AC', 'TV'], description: 'Standard Batiman B gran', images: ['🛏️'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true, currentReservationId: 'res-4' },
  { id: 'r-208', roomNumber: '208', category: 'deluxe',   floor: 2, building: 'Batiman B', capacity: 2, status: 'disponib',
    rates: { nuit: 6500, cd_1h: 1800, cd_2h: 2800, cd_3h: 3500, cd_extra_hour: 1100, weekend: 7500, long_sejour_daily: 5000 },
    amenities: ['King bed', 'AC', 'TV 50"', 'Frigo', 'Balkon'], description: 'Deluxe Batiman B', images: ['🏨'],
    hasAC: true, hasTV: true, hasWifi: true, hasBathroom: true },
];

// ──────────────────────────────────────────────────
// MOCK KLIYAN
// ──────────────────────────────────────────────────

export const mockGuests: HotelGuest[] = [
  { id: 'g-1', firstName: 'Jean', lastName: 'Pierre', phoneNumber: '+509 3456 1234', idNumber: 'CIN-001234', idType: 'CIN',
    nationality: 'Ayisyen', isVIP: false, isRegular: true, isBlocked: false, totalVisits: 12, totalSpent: 85000, createdAt: new Date(Date.now() - 180 * 86400000) },
  { id: 'g-2', firstName: 'Marie', lastName: 'Joseph', phoneNumber: '+509 3789 5678', idNumber: 'CIN-005678', idType: 'CIN',
    nationality: 'Ayisyen', isVIP: true, isRegular: true, isBlocked: false, totalVisits: 30, totalSpent: 350000, notes: 'Kliyan VIP — bay chanm pi bèl', createdAt: new Date(Date.now() - 365 * 86400000) },
  { id: 'g-3', firstName: 'Roberto', lastName: 'Santos', phoneNumber: '+1 305 555 0123', idNumber: 'PP-US1234', idType: 'passport',
    nationality: 'Ameriken', isVIP: false, isRegular: false, isBlocked: false, totalVisits: 2, totalSpent: 45000, createdAt: new Date(Date.now() - 30 * 86400000) },
  { id: 'g-4', firstName: 'Claudette', lastName: 'Bien-Aimé', phoneNumber: '+509 4812 3456',
    nationality: 'Ayisyen', isVIP: false, isRegular: true, isBlocked: false, totalVisits: 8, totalSpent: 52000, createdAt: new Date(Date.now() - 90 * 86400000) },
  { id: 'g-5', firstName: 'Ti Max', lastName: 'Dorsainvil', phoneNumber: '+509 3111 2222', idNumber: 'CIN-009999', idType: 'CIN',
    nationality: 'Ayisyen', isVIP: false, isRegular: false, isBlocked: true, blockedReason: 'Domaj chanm + pa peye', totalVisits: 3, totalSpent: 0, createdAt: new Date(Date.now() - 60 * 86400000) },
];

// ──────────────────────────────────────────────────
// MOCK REZÈVASYON AKTIF (4 chanm okipe)
// ──────────────────────────────────────────────────

export const mockReservations: HotelReservation[] = [
  // Chanm 103 — Nwit konplè, check-in yè swa
  {
    id: 'res-1', reservationNumber: 'RES-3001', guestId: 'g-1', guestName: 'Jean Pierre',
    roomId: 'r-103', roomNumber: '103', stayType: 'nuit',
    checkInTime: new Date(Date.now() - 14 * 3600000), // 14h de sa
    expectedCheckOutTime: new Date(Date.now() + 4 * 3600000), // 4h pou ale
    durationNights: 1,
    roomCharge: 4500, consumptionTotal: 900, extraCharges: 0, discount: 0, tax: 540, grandTotal: 5940,
    consumptions: [
      { id: 'c-1', name: 'Prestige (Byè)', quantity: 2, unitPrice: 150, total: 300, category: 'bar', addedAt: new Date(Date.now() - 8 * 3600000), addedBy: 'Kasyè Pierre' },
      { id: 'c-2', name: 'Griot ak Bannann', quantity: 1, unitPrice: 500, total: 500, category: 'room_service', addedAt: new Date(Date.now() - 6 * 3600000), addedBy: 'Kasyè Pierre' },
      { id: 'c-3', name: 'Dlo Culligan', quantity: 2, unitPrice: 50, total: 100, category: 'minibar', addedAt: new Date(Date.now() - 3 * 3600000), addedBy: 'Kasyè Pierre' },
    ],
    status: 'checked_in', isPaid: false, numberOfGuests: 2, cashierName: 'Kasyè Pierre',
    extensionCount: 0, createdAt: new Date(Date.now() - 14 * 3600000), updatedAt: new Date(Date.now() - 3 * 3600000),
  },

  // Chanm 202 — Kout dire 2h, tankou 45min rete
  {
    id: 'res-2', reservationNumber: 'RES-3002', guestId: 'g-4', guestName: 'Claudette Bien-Aimé',
    roomId: 'r-202', roomNumber: '202', stayType: 'courte_duree',
    checkInTime: new Date(Date.now() - 75 * 60000), // 1h15 de sa
    expectedCheckOutTime: new Date(Date.now() + 45 * 60000), // 45min rete
    durationHours: 2,
    roomCharge: 1800, consumptionTotal: 225, extraCharges: 0, discount: 0, tax: 203, grandTotal: 2228,
    consumptions: [
      { id: 'c-4', name: 'Red Bull', quantity: 1, unitPrice: 150, total: 150, category: 'minibar', addedAt: new Date(Date.now() - 30 * 60000), addedBy: 'Kasyè Marie' },
      { id: 'c-5', name: 'Coca-Cola', quantity: 1, unitPrice: 75, total: 75, category: 'minibar', addedAt: new Date(Date.now() - 30 * 60000), addedBy: 'Kasyè Marie' },
    ],
    status: 'checked_in', isPaid: false, numberOfGuests: 2, cashierName: 'Kasyè Marie',
    extensionCount: 0, createdAt: new Date(Date.now() - 75 * 60000), updatedAt: new Date(Date.now() - 30 * 60000),
  },

  // Chanm 204 — Kout dire 1h, EKSPIRE 20min de sa
  {
    id: 'res-3', reservationNumber: 'RES-3003', guestId: 'g-3', guestName: 'Roberto Santos',
    roomId: 'r-204', roomNumber: '204', stayType: 'courte_duree',
    checkInTime: new Date(Date.now() - 80 * 60000), // 1h20 de sa
    expectedCheckOutTime: new Date(Date.now() - 20 * 60000), // Fini 20min de sa!
    durationHours: 1,
    roomCharge: 2000, consumptionTotal: 500, extraCharges: 0, discount: 0, tax: 250, grandTotal: 2750,
    consumptions: [
      { id: 'c-6', name: 'Barbancourt 5 Etoile', quantity: 1, unitPrice: 300, total: 300, category: 'minibar', addedAt: new Date(Date.now() - 60 * 60000), addedBy: 'Kasyè Marie' },
      { id: 'c-7', name: 'Ji Natirèl', quantity: 1, unitPrice: 200, total: 200, category: 'bar', addedAt: new Date(Date.now() - 40 * 60000), addedBy: 'Kasyè Marie' },
    ],
    status: 'overstay', isPaid: false, numberOfGuests: 1, cashierName: 'Kasyè Marie',
    reminderSentAt: new Date(Date.now() - 35 * 60000),
    extensionCount: 0, createdAt: new Date(Date.now() - 80 * 60000), updatedAt: new Date(Date.now() - 20 * 60000),
  },

  // Chanm 207 — Long séjour 3 jou, 2 jou rete
  {
    id: 'res-4', reservationNumber: 'RES-3004', guestId: 'g-2', guestName: 'Marie Joseph',
    roomId: 'r-207', roomNumber: '207', stayType: 'long_sejour',
    checkInTime: new Date(Date.now() - 24 * 3600000), // Yè menm lè
    expectedCheckOutTime: new Date(Date.now() + 48 * 3600000), // 2 jou ankò
    durationNights: 3,
    roomCharge: 10500, consumptionTotal: 2200, extraCharges: 0, discount: 1000, tax: 1170, grandTotal: 12870,
    consumptions: [
      { id: 'c-8', name: 'Poulet Créole', quantity: 2, unitPrice: 450, total: 900, category: 'room_service', addedAt: new Date(Date.now() - 18 * 3600000), addedBy: 'Kasyè Pierre' },
      { id: 'c-9', name: 'Prestige (Byè)', quantity: 4, unitPrice: 150, total: 600, category: 'bar', addedAt: new Date(Date.now() - 12 * 3600000), addedBy: 'Kasyè Pierre' },
      { id: 'c-10', name: 'Dlo Culligan', quantity: 4, unitPrice: 50, total: 200, category: 'minibar', addedAt: new Date(Date.now() - 6 * 3600000), addedBy: 'Kasyè Pierre' },
      { id: 'c-11', name: 'Salade Mixte', quantity: 1, unitPrice: 200, total: 200, category: 'room_service', addedAt: new Date(Date.now() - 3 * 3600000), addedBy: 'Kasyè Pierre' },
      { id: 'c-12', name: 'Flan Kokoya', quantity: 2, unitPrice: 150, total: 300, category: 'restaurant', addedAt: new Date(Date.now() - 2 * 3600000), addedBy: 'Kasyè Pierre' },
    ],
    status: 'checked_in', isPaid: false, numberOfGuests: 2, specialRequests: 'Chanm trankil, pa deranje avan midi',
    cashierName: 'Kasyè Pierre',
    extensionCount: 0, createdAt: new Date(Date.now() - 24 * 3600000), updatedAt: new Date(Date.now() - 2 * 3600000),
  },
];

// ──────────────────────────────────────────────────
// MOCK HOUSEKEEPING
// ──────────────────────────────────────────────────

export const mockHousekeeping: HousekeepingTask[] = [
  { id: 'hk-1', roomId: 'r-104', roomNumber: '104', status: 'in_progress', requestedBy: 'Kasyè Pierre', assignedTo: 'Jacqueline', notes: 'Chanm netwayaj apre check-out', createdAt: new Date(Date.now() - 45 * 60000) },
];

// ──────────────────────────────────────────────────
// PWODWI BAR/RESTO POU ROOM SERVICE
// ──────────────────────────────────────────────────

export interface HotelProduct {
  id: string;
  name: string;
  price: number;
  category: 'bwason' | 'byè' | 'likè' | 'manje' | 'snack' | 'minibar';
  icon: string;
  isAvailable: boolean;
}

export const hotelProducts: HotelProduct[] = [
  // Bwason (pri match admin)
  { id: 'hp-1',  name: 'Coca-Cola',           price: 75,   category: 'bwason', icon: '🥤', isAvailable: true },
  { id: 'hp-2',  name: 'Sprite',              price: 75,   category: 'bwason', icon: '🧃', isAvailable: true },
  { id: 'hp-3',  name: 'Dlo Culligan',        price: 50,   category: 'bwason', icon: '💧', isAvailable: true },
  { id: 'hp-4',  name: 'Ji Natirèl',          price: 200,  category: 'bwason', icon: '🍊', isAvailable: true },
  { id: 'hp-5',  name: 'Red Bull',            price: 150,  category: 'bwason', icon: '⚡', isAvailable: true },
  // Byè
  { id: 'hp-6',  name: 'Prestige (Byè)',      price: 150,  category: 'byè',   icon: '🍺', isAvailable: true },
  { id: 'hp-7',  name: 'Heineken',            price: 200,  category: 'byè',   icon: '🍻', isAvailable: true },
  // Likè
  { id: 'hp-8',  name: 'Barbancourt 5 Etoile',price: 300,  category: 'likè',  icon: '🥃', isAvailable: true },
  { id: 'hp-9',  name: 'Barbancourt 3 Star',  price: 250,  category: 'likè',  icon: '🥃', isAvailable: true },
  { id: 'hp-10', name: 'Whisky Jack Daniels', price: 700,  category: 'likè',  icon: '🥃', isAvailable: true },
  // Manje (Room Service — pri match admin)
  { id: 'hp-11', name: 'Griot ak Bannann',    price: 500,  category: 'manje', icon: '🍖', isAvailable: true },
  { id: 'hp-12', name: 'Poulet Créole',       price: 450,  category: 'manje', icon: '🍗', isAvailable: true },
  { id: 'hp-13', name: 'Poisson Gros Sel',    price: 600,  category: 'manje', icon: '🐟', isAvailable: true },
  { id: 'hp-14', name: 'Diri Kole ak Pwa',    price: 250,  category: 'manje', icon: '🍛', isAvailable: true },
  { id: 'hp-15', name: 'Salade Mixte',        price: 200,  category: 'manje', icon: '🥗', isAvailable: true },
  { id: 'hp-16', name: 'Soup Joumou',         price: 350,  category: 'manje', icon: '🍲', isAvailable: true },
  // Snack / Minibar
  { id: 'hp-17', name: 'Chips',               price: 75,   category: 'snack', icon: '🥔', isAvailable: true },
  { id: 'hp-18', name: 'Chocolate',           price: 100,  category: 'snack', icon: '🍫', isAvailable: true },
  { id: 'hp-19', name: 'Cacahuèt',            price: 50,   category: 'snack', icon: '🥜', isAvailable: true },
];

// ──────────────────────────────────────────────────
// MOCK STATS
// ──────────────────────────────────────────────────

export const mockHotelStats = {
  totalRooms: mockRooms.length,
  availableRooms: mockRooms.filter(r => r.status === 'disponib').length,
  occupiedRooms: mockRooms.filter(r => r.status === 'okipe').length,
  maintenanceRooms: mockRooms.filter(r => r.status === 'antreti').length,
  blockedRooms: mockRooms.filter(r => r.status === 'bloke').length,
  occupancyRate: Math.round((mockRooms.filter(r => r.status === 'okipe').length / mockRooms.length) * 100),
  todayRevenue: 24570,
  todayCheckIns: 4,
  todayCheckOuts: 2,
  activeCD: mockReservations.filter(r => r.stayType === 'courte_duree' && r.status !== 'checked_out').length,
  pendingHousekeeping: mockHousekeeping.filter(h => h.status !== 'completed').length,
};

// ──────────────────────────────────────────────────
// HELPERS
// ──────────────────────────────────────────────────

let idCounter = 500;
export function generateId(): string {
  return `id-${Date.now()}-${idCounter++}`;
}

export function generateResNumber(): string {
  return `RES-${Math.floor(3000 + Math.random() * 7000)}`;
}

export function formatHTG(amount: number): string {
  return `${amount.toLocaleString()} HTG`;
}

export function formatUSD(htgAmount: number): string {
  return `$${(htgAmount / HOTEL_CONFIG.usdRate).toFixed(2)} USD`;
}

export function getTimeRemaining(checkoutTime: Date): { hours: number; minutes: number; seconds: number; isExpired: boolean; totalMinutes: number } {
  const diff = checkoutTime.getTime() - Date.now();
  const isExpired = diff <= 0;
  const absDiff = Math.abs(diff);
  const hours = Math.floor(absDiff / 3600000);
  const minutes = Math.floor((absDiff % 3600000) / 60000);
  const seconds = Math.floor((absDiff % 60000) / 1000);
  const totalMinutes = Math.floor(absDiff / 60000);
  return { hours, minutes, seconds, isExpired, totalMinutes };
}

export function getRoomPrice(room: HotelRoom, stayType: StayType, duration: number, isWeekend: boolean = false): number {
  switch (stayType) {
    case 'nuit':
      return isWeekend ? room.rates.weekend * duration : room.rates.nuit * duration;
    case 'courte_duree':
      if (duration === 1) return room.rates.cd_1h;
      if (duration === 2) return room.rates.cd_2h;
      if (duration === 3) return room.rates.cd_3h;
      return room.rates.cd_3h + (duration - 3) * room.rates.cd_extra_hour;
    case 'long_sejour':
      return room.rates.long_sejour_daily * duration;
    default:
      return room.rates.nuit;
  }
}

export const CATEGORY_CONFIG: Record<RoomCategory, { label: string; color: string; ionicon: string }> = {
  economy:  { label: 'Ekonomi',  color: '#888',    ionicon: 'bed-outline' },
  standard: { label: 'Standard', color: '#3498db', ionicon: 'bed' },
  deluxe:   { label: 'Deluxe',   color: '#f39c12', ionicon: 'business' },
  suite:    { label: 'Suite',    color: '#9b59b6', ionicon: 'diamond-outline' },
  vip:      { label: 'VIP',      color: '#e94560', ionicon: 'diamond' },
};

export const STAY_TYPE_CONFIG: Record<StayType, { label: string; ionicon: string; color: string }> = {
  nuit:          { label: 'Nuit Konplè',  ionicon: 'moon-outline', color: '#3498db' },
  courte_duree:  { label: 'Kout Dire',    ionicon: 'flash-outline', color: '#f39c12' },
  long_sejour:   { label: 'Long Séjour',  ionicon: 'calendar-outline', color: '#9b59b6' },
};

export const ROOM_STATUS_CONFIG: Record<HotelRoomStatus, { label: string; color: string; ionicon: string }> = {
  disponib: { label: 'Disponib',  color: '#27ae60', ionicon: 'checkmark-circle' },
  okipe:    { label: 'Okipe',     color: '#e94560', ionicon: 'ellipse' },
  antreti:  { label: 'Antreti',   color: '#f39c12', ionicon: 'construct-outline' },
  bloke:    { label: 'Bloke',     color: '#888',    ionicon: 'lock-closed' },
  ekspire:  { label: 'Ekspire!',  color: '#e74c3c', ionicon: 'alarm-outline' },
};
