// ============================================================
// APT Hotel - Hotel Context
// Jesyon chanm, rezèvasyon, check-in/out, konte àrebour CD,
// konsòmasyon, housekeeping, tout nan yon sèl kontèks
// ============================================================

import React, { createContext, useContext, useReducer, useEffect, useRef, ReactNode, useCallback } from 'react';
import { Alert, Vibration } from 'react-native';
import {
  mockRooms, mockReservations, mockGuests, mockHousekeeping, mockHotelStats,
  hotelProducts, HOTEL_CONFIG, generateId, generateResNumber,
  getTimeRemaining, getRoomPrice,
  type HotelRoom, type HotelReservation, type HotelGuest, type HousekeepingTask,
  type HotelRoomStatus, type StayType, type CheckInStatus, type HotelPaymentMethod,
  type RoomConsumptionItem, type HotelProduct, type RoomCategory,
} from '../data/mockData';

// ──────────────────────────────────────────────────
// STATE
// ──────────────────────────────────────────────────

interface HotelState {
  rooms: HotelRoom[];
  reservations: HotelReservation[];
  completedReservations: HotelReservation[];
  guests: HotelGuest[];
  housekeeping: HousekeepingTask[];
  products: HotelProduct[];
  cashierName: string;
  // Tick pou konte àrebour (chak segonn)
  tickCount: number;
}

const initialState: HotelState = {
  rooms: mockRooms,
  reservations: mockReservations,
  completedReservations: [],
  guests: mockGuests,
  housekeeping: mockHousekeeping,
  products: hotelProducts,
  cashierName: 'Kasyè Marie',
  tickCount: 0,
};

// ──────────────────────────────────────────────────
// ACTIONS
// ──────────────────────────────────────────────────

type HotelAction =
  | { type: 'TICK' }
  | { type: 'CHECK_IN'; roomId: string; guest: { firstName: string; lastName: string; phone: string; idNumber?: string }; stayType: StayType; duration: number; numberOfGuests: number; specialRequests?: string }
  | { type: 'CHECK_OUT'; reservationId: string; paymentMethod: HotelPaymentMethod }
  | { type: 'EXTEND_STAY'; reservationId: string; extraHours: number }
  | { type: 'ADD_CONSUMPTION'; reservationId: string; item: { name: string; quantity: number; unitPrice: number; category: RoomConsumptionItem['category'] } }
  | { type: 'APPLY_DISCOUNT'; reservationId: string; discount: number }
  | { type: 'UPDATE_ROOM_STATUS'; roomId: string; status: HotelRoomStatus }
  | { type: 'REQUEST_HOUSEKEEPING'; roomId: string; roomNumber: string; notes?: string }
  | { type: 'COMPLETE_HOUSEKEEPING'; taskId: string }
  | { type: 'ADD_GUEST'; guest: Omit<HotelGuest, 'id' | 'createdAt' | 'totalVisits' | 'totalSpent' | 'isVIP' | 'isRegular' | 'isBlocked'> }
  | { type: 'BLOCK_GUEST'; guestId: string; reason: string }
  | { type: 'UNBLOCK_GUEST'; guestId: string };

function recalcReservation(res: HotelReservation): HotelReservation {
  const consumptionTotal = res.consumptions.reduce((s, c) => s + c.total, 0);
  const subtotal = res.roomCharge + consumptionTotal + res.extraCharges - res.discount;
  const tax = Math.round(subtotal * HOTEL_CONFIG.taxRate);
  return { ...res, consumptionTotal, tax, grandTotal: subtotal + tax };
}

function hotelReducer(state: HotelState, action: HotelAction): HotelState {
  switch (action.type) {

    case 'TICK': {
      // Verifye kout dire ki ekspire
      const now = Date.now();
      let updatedReservations = state.reservations.map(res => {
        if (res.stayType !== 'courte_duree' || res.status === 'checked_out') return res;
        const remaining = res.expectedCheckOutTime.getTime() - now;

        // Ekspire?
        if (remaining <= 0 && res.status !== 'overstay') {
          return { ...res, status: 'overstay' as CheckInStatus, updatedAt: new Date() };
        }
        return res;
      });

      // Mete chanm nan estati ekspire
      const rooms = state.rooms.map(room => {
        const res = updatedReservations.find(r => r.roomId === room.id && r.status === 'overstay');
        if (res && room.status !== 'ekspire') {
          return { ...room, status: 'ekspire' as HotelRoomStatus };
        }
        return room;
      });

      return { ...state, reservations: updatedReservations, rooms, tickCount: state.tickCount + 1 };
    }

    case 'CHECK_IN': {
      const room = state.rooms.find(r => r.id === action.roomId);
      if (!room || room.status !== 'disponib') return state;

      // Kreye oswa jwenn kliyan
      let guest = state.guests.find(g =>
        g.phoneNumber === action.guest.phone ||
        (action.guest.idNumber && g.idNumber === action.guest.idNumber)
      );

      let guests = state.guests;
      if (!guest) {
        guest = {
          id: generateId(),
          firstName: action.guest.firstName,
          lastName: action.guest.lastName,
          phoneNumber: action.guest.phone,
          idNumber: action.guest.idNumber,
          nationality: 'Ayisyen',
          isVIP: false,
          isRegular: false,
          isBlocked: false,
          totalVisits: 0,
          totalSpent: 0,
          createdAt: new Date(),
        };
        guests = [...guests, guest];
      }

      if (guest.isBlocked) return state; // Pa aksepte kliyan bloke

      const isWeekend = [0, 5, 6].includes(new Date().getDay()); // Vandredi, Samdi, Dimanch
      const roomCharge = getRoomPrice(room, action.stayType, action.duration, isWeekend);
      const tax = Math.round(roomCharge * HOTEL_CONFIG.taxRate);

      const now = new Date();
      let expectedCheckOut: Date;
      if (action.stayType === 'courte_duree') {
        expectedCheckOut = new Date(now.getTime() + action.duration * 3600000);
      } else if (action.stayType === 'nuit') {
        // Check-out demen maten 12h
        const tomorrow = new Date(now);
        tomorrow.setDate(tomorrow.getDate() + action.duration);
        tomorrow.setHours(12, 0, 0, 0);
        expectedCheckOut = tomorrow;
      } else {
        // Long séjour
        expectedCheckOut = new Date(now.getTime() + action.duration * 24 * 3600000);
      }

      const reservation: HotelReservation = {
        id: generateId(),
        reservationNumber: generateResNumber(),
        guestId: guest.id,
        guestName: `${action.guest.firstName} ${action.guest.lastName}`,
        roomId: room.id,
        roomNumber: room.roomNumber,
        stayType: action.stayType,
        checkInTime: now,
        expectedCheckOutTime: expectedCheckOut,
        durationHours: action.stayType === 'courte_duree' ? action.duration : undefined,
        durationNights: action.stayType !== 'courte_duree' ? action.duration : undefined,
        roomCharge,
        consumptionTotal: 0,
        extraCharges: 0,
        discount: 0,
        tax,
        grandTotal: roomCharge + tax,
        consumptions: [],
        status: 'checked_in',
        isPaid: false,
        numberOfGuests: action.numberOfGuests,
        specialRequests: action.specialRequests,
        cashierName: state.cashierName,
        extensionCount: 0,
        createdAt: now,
        updatedAt: now,
      };

      const updatedRooms = state.rooms.map(r =>
        r.id === room.id ? { ...r, status: 'okipe' as HotelRoomStatus, currentReservationId: reservation.id } : r
      );

      const updatedGuests = guests.map(g =>
        g.id === guest!.id ? { ...g, totalVisits: g.totalVisits + 1 } : g
      );

      return {
        ...state,
        rooms: updatedRooms,
        reservations: [...state.reservations, reservation],
        guests: updatedGuests,
      };
    }

    case 'CHECK_OUT': {
      const res = state.reservations.find(r => r.id === action.reservationId);
      if (!res) return state;

      // Kalkile sipliman si overstay
      let extraCharges = res.extraCharges;
      if (res.stayType === 'courte_duree' && res.status === 'overstay') {
        const room = state.rooms.find(r => r.id === res.roomId);
        if (room) {
          const overMinutes = Math.ceil((Date.now() - res.expectedCheckOutTime.getTime()) / 60000);
          const overHours = Math.ceil(overMinutes / 60);
          extraCharges += overHours * room.rates.cd_extra_hour;
        }
      }

      const finalRes: HotelReservation = recalcReservation({
        ...res,
        extraCharges,
        status: 'checked_out',
        isPaid: true,
        paymentMethod: action.paymentMethod,
        actualCheckOutTime: new Date(),
        updatedAt: new Date(),
      });

      // Met chanm nan antreti (pou netwayaj)
      const rooms = state.rooms.map(r =>
        r.id === res.roomId ? { ...r, status: 'antreti' as HotelRoomStatus, currentReservationId: undefined } : r
      );

      // Mete a jou depans total kliyan
      const guests = state.guests.map(g =>
        g.id === res.guestId ? { ...g, totalSpent: g.totalSpent + finalRes.grandTotal, isRegular: g.totalVisits >= 5 } : g
      );

      // Kreye task housekeeping otomatikman
      const hkTask: HousekeepingTask = {
        id: generateId(),
        roomId: res.roomId,
        roomNumber: res.roomNumber,
        status: 'pending',
        requestedBy: state.cashierName,
        notes: `Netwayaj apre check-out ${res.guestName}`,
        createdAt: new Date(),
      };

      return {
        ...state,
        rooms,
        reservations: state.reservations.filter(r => r.id !== action.reservationId),
        completedReservations: [...state.completedReservations, finalRes],
        guests,
        housekeeping: [...state.housekeeping, hkTask],
      };
    }

    case 'EXTEND_STAY': {
      const reservations = state.reservations.map(res => {
        if (res.id !== action.reservationId) return res;
        const room = state.rooms.find(r => r.id === res.roomId);
        if (!room) return res;

        const extraCharge = action.extraHours * room.rates.cd_extra_hour;
        const newCheckout = new Date(
          Math.max(res.expectedCheckOutTime.getTime(), Date.now()) + action.extraHours * 3600000
        );

        return recalcReservation({
          ...res,
          expectedCheckOutTime: newCheckout,
          extraCharges: res.extraCharges + extraCharge,
          status: 'extended',
          extensionCount: res.extensionCount + 1,
          updatedAt: new Date(),
        });
      });

      // Mete chanm retounen nan okipe si li te ekspire
      const rooms = state.rooms.map(room => {
        const res = reservations.find(r => r.roomId === room.id && r.status === 'extended');
        if (res && room.status === 'ekspire') {
          return { ...room, status: 'okipe' as HotelRoomStatus };
        }
        return room;
      });

      return { ...state, reservations, rooms };
    }

    case 'ADD_CONSUMPTION': {
      const reservations = state.reservations.map(res => {
        if (res.id !== action.reservationId) return res;
        const newItem: RoomConsumptionItem = {
          id: generateId(),
          name: action.item.name,
          quantity: action.item.quantity,
          unitPrice: action.item.unitPrice,
          total: action.item.quantity * action.item.unitPrice,
          category: action.item.category,
          addedAt: new Date(),
          addedBy: state.cashierName,
        };
        return recalcReservation({
          ...res,
          consumptions: [...res.consumptions, newItem],
          updatedAt: new Date(),
        });
      });
      return { ...state, reservations };
    }

    case 'APPLY_DISCOUNT': {
      const reservations = state.reservations.map(res =>
        res.id === action.reservationId
          ? recalcReservation({ ...res, discount: action.discount, updatedAt: new Date() })
          : res
      );
      return { ...state, reservations };
    }

    case 'UPDATE_ROOM_STATUS': {
      const rooms = state.rooms.map(r =>
        r.id === action.roomId ? { ...r, status: action.status } : r
      );
      return { ...state, rooms };
    }

    case 'REQUEST_HOUSEKEEPING': {
      const task: HousekeepingTask = {
        id: generateId(),
        roomId: action.roomId,
        roomNumber: action.roomNumber,
        status: 'pending',
        requestedBy: state.cashierName,
        notes: action.notes,
        createdAt: new Date(),
      };
      return { ...state, housekeeping: [...state.housekeeping, task] };
    }

    case 'COMPLETE_HOUSEKEEPING': {
      const housekeeping = state.housekeeping.map(t =>
        t.id === action.taskId
          ? { ...t, status: 'completed' as const, completedAt: new Date() }
          : t
      );
      // Libere chanm si li te nan antreti
      const task = state.housekeeping.find(t => t.id === action.taskId);
      let rooms = state.rooms;
      if (task) {
        rooms = rooms.map(r =>
          r.id === task.roomId && r.status === 'antreti'
            ? { ...r, status: 'disponib' as HotelRoomStatus }
            : r
        );
      }
      return { ...state, housekeeping, rooms };
    }

    case 'ADD_GUEST': {
      const guest: HotelGuest = {
        ...action.guest,
        id: generateId(),
        isVIP: false,
        isRegular: false,
        isBlocked: false,
        totalVisits: 0,
        totalSpent: 0,
        createdAt: new Date(),
      };
      return { ...state, guests: [...state.guests, guest] };
    }

    case 'BLOCK_GUEST': {
      const guests = state.guests.map(g =>
        g.id === action.guestId ? { ...g, isBlocked: true, blockedReason: action.reason } : g
      );
      return { ...state, guests };
    }

    case 'UNBLOCK_GUEST': {
      const guests = state.guests.map(g =>
        g.id === action.guestId ? { ...g, isBlocked: false, blockedReason: undefined } : g
      );
      return { ...state, guests };
    }

    default:
      return state;
  }
}

// ──────────────────────────────────────────────────
// CONTEXT INTERFACE
// ──────────────────────────────────────────────────

interface HotelContextType extends HotelState {
  // Aksyon
  checkIn: (roomId: string, guest: { firstName: string; lastName: string; phone: string; idNumber?: string }, stayType: StayType, duration: number, numberOfGuests: number, specialRequests?: string) => void;
  checkOut: (reservationId: string, paymentMethod: HotelPaymentMethod) => void;
  extendStay: (reservationId: string, extraHours: number) => void;
  addConsumption: (reservationId: string, item: { name: string; quantity: number; unitPrice: number; category: RoomConsumptionItem['category'] }) => void;
  applyDiscount: (reservationId: string, discount: number) => void;
  updateRoomStatus: (roomId: string, status: HotelRoomStatus) => void;
  requestHousekeeping: (roomId: string, roomNumber: string, notes?: string) => void;
  completeHousekeeping: (taskId: string) => void;
  // Kalkile
  getReservationForRoom: (roomId: string) => HotelReservation | undefined;
  getGuestById: (guestId: string) => HotelGuest | undefined;
  getAvailableRooms: (category?: RoomCategory) => HotelRoom[];
  getOccupiedRooms: () => HotelRoom[];
  getCDReservations: () => HotelReservation[];
  stats: typeof mockHotelStats;
}

const HotelContext = createContext<HotelContextType | null>(null);

export function useHotel() {
  const ctx = useContext(HotelContext);
  if (!ctx) throw new Error('useHotel dwe andedan HotelProvider');
  return ctx;
}

// ──────────────────────────────────────────────────
// PROVIDER
// ──────────────────────────────────────────────────

export function HotelProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(hotelReducer, initialState);
  const reminderRef = useRef<Set<string>>(new Set());

  // ═══ TICK CHAK SEGONN (pou konte àrebour CD) ═══
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // ═══ ALÈT 15 MIN AVAN TAN FINI (CD) ═══
  useEffect(() => {
    state.reservations.forEach(res => {
      if (res.stayType !== 'courte_duree' || res.status === 'checked_out') return;
      const remaining = res.expectedCheckOutTime.getTime() - Date.now();
      const warningMs = HOTEL_CONFIG.cdWarningMinutes * 60000;

      if (remaining > 0 && remaining <= warningMs && !reminderRef.current.has(res.id)) {
        reminderRef.current.add(res.id);
        Vibration.vibrate([200, 100, 200, 100, 200]);
        const mins = Math.ceil(remaining / 60000);
        Alert.alert(
          `Chanm ${res.roomNumber} — ${mins} min rete`,
          `Kliyan: ${res.guestName}\nTip: Kout Dire ${res.durationHours}h\n\nTan pral fini nan ${mins} minit.`,
          [
            { text: 'OK' },
            {
              text: 'Pwolonge +1h',
              onPress: () => dispatch({ type: 'EXTEND_STAY', reservationId: res.id, extraHours: 1 }),
            },
          ]
        );
      }

      // Alèt overstay
      if (remaining < 0 && !reminderRef.current.has(`over-${res.id}`)) {
        reminderRef.current.add(`over-${res.id}`);
        Vibration.vibrate([500, 200, 500]);
        const overMins = Math.ceil(Math.abs(remaining) / 60000);
        Alert.alert(
          `Chanm ${res.roomNumber} — Tan DEPASE!`,
          `Kliyan: ${res.guestName}\nDepase pa ${overMins} minit.\n\nSipliman ap kalkile otomatikman.`,
          [
            { text: 'Kontakte Kliyan' },
            {
              text: 'Pwolonge +1h',
              onPress: () => dispatch({ type: 'EXTEND_STAY', reservationId: res.id, extraHours: 1 }),
            },
          ]
        );
      }
    });
  }, [state.tickCount]);

  // ═══ COMPUTED VALUES ═══
  const getReservationForRoom = useCallback((roomId: string) => {
    return state.reservations.find(r => r.roomId === roomId && r.status !== 'checked_out');
  }, [state.reservations]);

  const getGuestById = useCallback((guestId: string) => {
    return state.guests.find(g => g.id === guestId);
  }, [state.guests]);

  const getAvailableRooms = useCallback((category?: RoomCategory) => {
    return state.rooms.filter(r => r.status === 'disponib' && (!category || r.category === category));
  }, [state.rooms]);

  const getOccupiedRooms = useCallback(() => {
    return state.rooms.filter(r => r.status === 'okipe' || r.status === 'ekspire');
  }, [state.rooms]);

  const getCDReservations = useCallback(() => {
    return state.reservations.filter(r => r.stayType === 'courte_duree' && r.status !== 'checked_out');
  }, [state.reservations]);

  const stats = {
    totalRooms: state.rooms.length,
    availableRooms: state.rooms.filter(r => r.status === 'disponib').length,
    occupiedRooms: state.rooms.filter(r => r.status === 'okipe' || r.status === 'ekspire').length,
    maintenanceRooms: state.rooms.filter(r => r.status === 'antreti').length,
    blockedRooms: state.rooms.filter(r => r.status === 'bloke').length,
    occupancyRate: Math.round(
      (state.rooms.filter(r => r.status === 'okipe' || r.status === 'ekspire').length / state.rooms.length) * 100
    ),
    todayRevenue: state.completedReservations.reduce((s, r) => s + r.grandTotal, 0) + mockHotelStats.todayRevenue,
    todayCheckIns: state.reservations.length + state.completedReservations.length,
    todayCheckOuts: state.completedReservations.length + mockHotelStats.todayCheckOuts,
    activeCD: state.reservations.filter(r => r.stayType === 'courte_duree' && r.status !== 'checked_out').length,
    pendingHousekeeping: state.housekeeping.filter(h => h.status !== 'completed').length,
  };

  return (
    <HotelContext.Provider
      value={{
        ...state,
        checkIn: (roomId, guest, stayType, duration, numberOfGuests, specialRequests) =>
          dispatch({ type: 'CHECK_IN', roomId, guest, stayType, duration, numberOfGuests, specialRequests }),
        checkOut: (reservationId, paymentMethod) =>
          dispatch({ type: 'CHECK_OUT', reservationId, paymentMethod }),
        extendStay: (reservationId, extraHours) =>
          dispatch({ type: 'EXTEND_STAY', reservationId, extraHours }),
        addConsumption: (reservationId, item) =>
          dispatch({ type: 'ADD_CONSUMPTION', reservationId, item }),
        applyDiscount: (reservationId, discount) =>
          dispatch({ type: 'APPLY_DISCOUNT', reservationId, discount }),
        updateRoomStatus: (roomId, status) =>
          dispatch({ type: 'UPDATE_ROOM_STATUS', roomId, status }),
        requestHousekeeping: (roomId, roomNumber, notes) =>
          dispatch({ type: 'REQUEST_HOUSEKEEPING', roomId, roomNumber, notes }),
        completeHousekeeping: (taskId) =>
          dispatch({ type: 'COMPLETE_HOUSEKEEPING', taskId }),
        getReservationForRoom,
        getGuestById,
        getAvailableRooms,
        getOccupiedRooms,
        getCDReservations,
        stats,
      }}
    >
      {children}
    </HotelContext.Provider>
  );
}
