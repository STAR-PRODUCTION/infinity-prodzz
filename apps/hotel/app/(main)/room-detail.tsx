// ============================================================
// APT Hotel - Room Detail + Checkout Screen
// Detay chanm, konte àrebour, konsòmasyon, faktirasyon, check-out
// ============================================================

import React, { useState, useCallback } from 'react';
import { TouchableOpacity, Alert, Vibration } from 'react-native';
import { YStack, XStack, Text, Card, ScrollView, Button, Input } from 'tamagui';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useHotel } from '../../src/contexts/HotelContext';
import {
  HOTEL_CONFIG, formatHTG, formatUSD, getTimeRemaining,
  CATEGORY_CONFIG, STAY_TYPE_CONFIG, ROOM_STATUS_CONFIG,
  type HotelPaymentMethod,
} from '../../src/data/mockData';

const PAYMENT_METHODS: { key: HotelPaymentMethod; label: string; ionicon: string }[] = [
  { key: 'cash_htg', label: 'Cash HTG', ionicon: 'cash-outline' },
  { key: 'cash_usd', label: 'Cash USD', ionicon: 'logo-usd' },
  { key: 'moncash', label: 'MonCash', ionicon: 'phone-portrait-outline' },
  { key: 'natcash', label: 'NatCash', ionicon: 'phone-landscape-outline' },
  { key: 'virement', label: 'Virement', ionicon: 'swap-horizontal-outline' },
  { key: 'credit', label: 'Kredi', ionicon: 'card-outline' },
];

export default function RoomDetailScreen() {
  const router = useRouter();
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const {
    rooms, getReservationForRoom, getGuestById,
    checkOut, extendStay, applyDiscount, updateRoomStatus, requestHousekeeping,
  } = useHotel();

  const room = rooms.find(r => r.id === roomId);
  const reservation = room ? getReservationForRoom(room.id) : null;
  const guest = reservation ? getGuestById(reservation.guestId) : null;

  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<HotelPaymentMethod>('cash_htg');
  const [discountPercent, setDiscountPercent] = useState('');
  const [showExtend, setShowExtend] = useState(false);

  if (!room) {
    return (
      <YStack flex={1} backgroundColor="#0a0a1a" justifyContent="center" alignItems="center">
        <Text color="#888">Chanm pa jwenn</Text>
        <Button marginTop="$3" onPress={() => router.back()}><Text>Retounen</Text></Button>
      </YStack>
    );
  }

  const catConf = CATEGORY_CONFIG[room.category];
  const statusConf = ROOM_STATUS_CONFIG[room.status];

  const cd = reservation?.stayType === 'courte_duree' && reservation.expectedCheckOutTime
    ? getTimeRemaining(reservation.expectedCheckOutTime)
    : null;

  const isCD = reservation?.stayType === 'courte_duree';
  const isExpired = cd?.isExpired || room.status === 'ekspire';

  // Overstay extra charges
  const overstayCharge = isExpired && cd
    ? Math.ceil((cd.hours * 60 + cd.minutes) / 60) * (room.rates.cd_extra_hour || 0)
    : 0;

  // ═══ HANDLERS ═══
  const handleExtend = (hours: number) => {
    if (!reservation) return;
    extendStay(reservation.id, hours);
    setShowExtend(false);
    Alert.alert('Pwolongasyon Reyisi', `${hours} lè ajoute. Nouvo konte àrebour koumanse.`);
  };

  const handleApplyDiscount = () => {
    if (!reservation) return;
    const pct = parseInt(discountPercent);
    if (isNaN(pct) || pct < 0 || pct > HOTEL_CONFIG.maxDiscount) {
      Alert.alert('Erè', `Rediksyon pa ka depase ${HOTEL_CONFIG.maxDiscount}%`);
      return;
    }
    applyDiscount(reservation.id, pct);
    setDiscountPercent('');
    Alert.alert('Siksè', `Rediksyon ${pct}% aplike`);
  };

  const handleCheckOut = () => {
    if (!reservation) return;
    Alert.alert(
      'Konfime Check-out',
      `Check-out chanm ${room.roomNumber}?\nKliyan: ${guest?.firstName} ${guest?.lastName}\nTotal: ${formatHTG(reservation.grandTotal)}`,
      [
        { text: 'Anile', style: 'cancel' },
        {
          text: 'Check-out',
          onPress: () => {
            checkOut(reservation.id, paymentMethod);
            Alert.alert(
              'Check-out Reyisi!',
              `Chanm ${room.roomNumber} libere.\nPeman: ${
                PAYMENT_METHODS.find(p => p.key === paymentMethod)?.label
              }\nTotal: ${formatHTG(reservation.grandTotal)}`,
              [{ text: 'OK', onPress: () => router.replace('/(main)') }]
            );
          },
        },
      ]
    );
  };

  const handleRequestHousekeeping = () => {
    requestHousekeeping(room.id, room.roomNumber, 'nètwayaj apre check-out');
    Alert.alert('Siksè', 'Demand menaj voye');
  };

  const handleBlockUnblock = () => {
    if (room.status === 'bloke') {
      updateRoomStatus(room.id, 'disponib');
    } else if (room.status === 'disponib' || room.status === 'antreti') {
      Alert.alert('Bloke Chanm', `Bloke chanm ${room.roomNumber}?`, [
        { text: 'Anile', style: 'cancel' },
        { text: 'Bloke', style: 'destructive', onPress: () => updateRoomStatus(room.id, 'bloke') },
      ]);
    }
  };

  // ═══ RENDER ═══
  return (
    <YStack flex={1} backgroundColor="#0a0a1a">
      {/* ═══ HEADER ═══ */}
      <YStack backgroundColor="#1a1a2e" paddingHorizontal="$4" paddingTop="$2" paddingBottom="$3" borderBottomWidth={1} borderBottomColor="#333">
        <XStack justifyContent="space-between" alignItems="center">
          <TouchableOpacity onPress={() => router.back()}>
            <XStack alignItems="center" gap="$1">
              <Ionicons name="arrow-back" size={20} color="#e94560" />
              <Text color="#e94560" fontSize={13}>Retounen</Text>
            </XStack>
          </TouchableOpacity>
          <XStack alignItems="center" gap="$2">
            <Text color="white" fontSize={20} fontWeight="800">Chanm {room.roomNumber}</Text>
            <YStack backgroundColor={statusConf.color + '22'} paddingHorizontal={8} paddingVertical={2} borderRadius={8}>
              <Text color={statusConf.color} fontSize={10} fontWeight="600">{statusConf.label}</Text>
            </YStack>
          </XStack>
          <TouchableOpacity onPress={() => router.push({ pathname: '/(main)/room-service', params: { roomId: room.id } })}>
            <Ionicons name="restaurant-outline" size={22} color="#e94560" />
          </TouchableOpacity>
        </XStack>
      </YStack>

      <ScrollView flex={1} contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
        {/* ═══ CHANM INFO ═══ */}
        <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#333" marginBottom="$3">
          <XStack justifyContent="space-between" alignItems="flex-start">
            <YStack flex={1}>
              <XStack alignItems="center" gap="$2" marginBottom="$1">
                <Ionicons name={catConf.ionicon as any} size={22} color={catConf.color} />
                <Text color={catConf.color} fontSize={14} fontWeight="700">{catConf.label}</Text>
              </XStack>
              <Text color="#888" fontSize={12} marginBottom="$1">{room.description}</Text>
              <Text color="#555" fontSize={11}>Etaj {room.floor} • {room.building} • Maks {room.capacity} moun</Text>
              <XStack gap={6} marginTop={6}>
                {room.hasAC && <YStack backgroundColor="#0f0f23" padding={4} borderRadius={4}><XStack alignItems="center" gap={3}><Ionicons name="snow" size={11} color="#3498db" /><Text fontSize={11} color="#3498db">AC</Text></XStack></YStack>}
                {room.hasTV && <YStack backgroundColor="#0f0f23" padding={4} borderRadius={4}><XStack alignItems="center" gap={3}><Ionicons name="tv-outline" size={11} color="#888" /><Text fontSize={11} color="#888">TV</Text></XStack></YStack>}
                {room.hasWifi && <YStack backgroundColor="#0f0f23" padding={4} borderRadius={4}><XStack alignItems="center" gap={3}><Ionicons name="wifi" size={11} color="#27ae60" /><Text fontSize={11} color="#27ae60">WiFi</Text></XStack></YStack>}
                {room.hasBathroom && <YStack backgroundColor="#0f0f23" padding={4} borderRadius={4}><XStack alignItems="center" gap={3}><Ionicons name="water-outline" size={11} color="#888" /><Text fontSize={11} color="#888">Douch</Text></XStack></YStack>}
              </XStack>
            </YStack>
          </XStack>
        </Card>

        {/* ═══ CD COUNTDOWN ═══ */}
        {isCD && reservation && cd && (
          <Card
            backgroundColor={isExpired ? '#e9456015' : '#27ae6015'}
            borderRadius="$4"
            padding="$4"
            borderWidth={2}
            borderColor={isExpired ? '#e94560' : '#27ae60'}
            marginBottom="$3"
          >
            <XStack justifyContent="space-between" alignItems="center">
              <YStack>
                <XStack alignItems="center" gap="$1">
                  <Ionicons name={isExpired ? 'alert-circle' : 'timer-outline'} size={13} color="#888" />
                  <Text color="#888" fontSize={11}>{isExpired ? 'EKSPIRE DEPI' : 'Konte Àrebour'}</Text>
                </XStack>
                <Text
                  color={isExpired ? '#e94560' : cd.hours === 0 && cd.minutes <= 15 ? '#f39c12' : '#27ae60'}
                  fontSize={36}
                  fontWeight="800"
                  letterSpacing={2}
                >
                  {isExpired ? '-' : ''}{cd.hours}:{String(cd.minutes).padStart(2, '0')}:{String(cd.seconds).padStart(2, '0')}
                </Text>
                <Text color="#888" fontSize={11}>
                  {STAY_TYPE_CONFIG[reservation.stayType].label} — {reservation.stayType === 'courte_duree' ? `${reservation.durationHours || 0}h` : `${reservation.durationNights || 0} nwit`}
                  {reservation.extensionCount > 0 ? ` (+${reservation.extensionCount} pwolongasyon)` : ''}
                </Text>
              </YStack>

              <YStack gap="$2">
                <TouchableOpacity onPress={() => setShowExtend(!showExtend)}>
                  <YStack
                    backgroundColor="#3498db22"
                    borderWidth={1}
                    borderColor="#3498db"
                    borderRadius="$3"
                    paddingHorizontal="$3"
                    paddingVertical="$2"
                    alignItems="center"
                  >
                    <Ionicons name="add-circle-outline" size={18} color="#3498db" />
                    <Text color="#3498db" fontSize={9}>Pwolonje</Text>
                  </YStack>
                </TouchableOpacity>
              </YStack>
            </XStack>

            {isExpired && overstayCharge > 0 && (
              <XStack backgroundColor="#e7455022" borderRadius="$2" padding="$2" marginTop="$2" gap="$2" alignItems="center">
                <XStack alignItems="center" gap="$1"><Ionicons name="flash" size={14} color="#e94560" /><Text color="#e94560" fontSize={12}>Chaj siplemantè:</Text></XStack>
                <Text color="#e94560" fontSize={14} fontWeight="700">{formatHTG(overstayCharge)}</Text>
              </XStack>
            )}

            {/* Extension options */}
            {showExtend && (
              <YStack marginTop="$3" paddingTop="$3" borderTopWidth={1} borderTopColor="#333" gap="$2">
                <Text color="white" fontSize={12} fontWeight="600">Pwolonje konbyen lè?</Text>
                <XStack gap="$2">
                  {[1, 2, 3].map(h => (
                    <TouchableOpacity key={h} onPress={() => handleExtend(h)}>
                      <YStack
                        backgroundColor="#3498db22"
                        borderWidth={1}
                        borderColor="#3498db"
                        borderRadius="$3"
                        paddingHorizontal="$3"
                        paddingVertical="$2"
                        alignItems="center"
                      >
                        <Text color="#3498db" fontSize={16} fontWeight="700">+{h}h</Text>
                        <Text color="#888" fontSize={9}>{formatHTG(room.rates.cd_extra_hour * h)}</Text>
                      </YStack>
                    </TouchableOpacity>
                  ))}
                </XStack>
              </YStack>
            )}
          </Card>
        )}

        {/* ═══ NUIT / LONG SÉJOUR INFO ═══ */}
        {reservation && reservation.stayType !== 'courte_duree' && (
          <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#333" marginBottom="$3">
            <XStack alignItems="center" gap="$2" marginBottom="$2">
              <Ionicons name={STAY_TYPE_CONFIG[reservation.stayType].ionicon as any} size={18} color={STAY_TYPE_CONFIG[reservation.stayType].color} />
              <Text color="white" fontSize={14} fontWeight="600">{STAY_TYPE_CONFIG[reservation.stayType].label}</Text>
            </XStack>
            <XStack justifyContent="space-between">
              <YStack>
                <Text color="#888" fontSize={10}>Check-in</Text>
                <Text color="white" fontSize={12}>{new Date(reservation.checkInTime).toLocaleDateString('fr-HT')}</Text>
                <Text color="#888" fontSize={10}>{new Date(reservation.checkInTime).toLocaleTimeString('fr-HT', { hour: '2-digit', minute: '2-digit' })}</Text>
              </YStack>
              <Ionicons name="arrow-forward" size={16} color="#888" />
              <YStack alignItems="flex-end">
                <Text color="#888" fontSize={10}>Check-out</Text>
                <Text color="white" fontSize={12}>{reservation.expectedCheckOutTime ? new Date(reservation.expectedCheckOutTime).toLocaleDateString('fr-HT') : '—'}</Text>
                <Text color="#888" fontSize={10}>{reservation.expectedCheckOutTime ? new Date(reservation.expectedCheckOutTime).toLocaleTimeString('fr-HT', { hour: '2-digit', minute: '2-digit' }) : ''}</Text>
              </YStack>
            </XStack>
            <XStack marginTop="$2" gap="$2">
              <Text color="#888" fontSize={11}>Dire: {reservation.durationNights || 0} nwit</Text>
            </XStack>
          </Card>
        )}

        {/* ═══ KLIYAN INFO ═══ */}
        {guest && (
          <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#333" marginBottom="$3">
            <XStack alignItems="center" gap="$2" marginBottom="$3">
              <Ionicons name="person" size={18} color="#e94560" />
              <Text color="white" fontSize={14} fontWeight="600">Kliyan</Text>
              {guest.isVIP && (
                <YStack backgroundColor="#f39c1222" paddingHorizontal={6} paddingVertical={1} borderRadius={6}>
                  <XStack alignItems="center" gap={3}><Ionicons name="star" size={10} color="#f39c12" /><Text color="#f39c12" fontSize={9} fontWeight="600">VIP</Text></XStack>
                </YStack>
              )}
            </XStack>
            <YStack gap="$2">
              <XStack justifyContent="space-between">
                <Text color="#888" fontSize={12}>Non</Text>
                <Text color="white" fontSize={12} fontWeight="600">{guest.firstName} {guest.lastName}</Text>
              </XStack>
              <XStack justifyContent="space-between">
                <Text color="#888" fontSize={12}>Telefòn</Text>
                <Text color="#ccc" fontSize={12}>{guest.phoneNumber || '—'}</Text>
              </XStack>
              <XStack justifyContent="space-between">
                <Text color="#888" fontSize={12}>Vizit total</Text>
                <Text color="#ccc" fontSize={12}>{guest.totalVisits}</Text>
              </XStack>
              {reservation && (
                <XStack justifyContent="space-between">
                  <Text color="#888" fontSize={12}>Moun nan chanm</Text>
                  <Text color="#ccc" fontSize={12}>{reservation.numberOfGuests}</Text>
                </XStack>
              )}
            </YStack>
          </Card>
        )}

        {/* ═══ KONSÒMASYON ═══ */}
        {reservation && (
          <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#333" marginBottom="$3">
            <XStack justifyContent="space-between" alignItems="center" marginBottom="$3">
              <XStack alignItems="center" gap="$2">
                <Ionicons name="restaurant" size={18} color="#e94560" />
                <Text color="white" fontSize={14} fontWeight="600">Konsòmasyon</Text>
              </XStack>
              <TouchableOpacity onPress={() => router.push({ pathname: '/(main)/room-service', params: { roomId: room.id } })}>
                <XStack alignItems="center" gap="$1" backgroundColor="#e9456022" paddingHorizontal="$2" paddingVertical={4} borderRadius="$2">
                  <Ionicons name="add" size={14} color="#e94560" />
                  <Text color="#e94560" fontSize={11} fontWeight="600">Ajoute</Text>
                </XStack>
              </TouchableOpacity>
            </XStack>

            {reservation.consumptions.length === 0 ? (
              <Text color="#555" fontSize={12} textAlign="center" paddingVertical="$2">Pa gen konsòmasyon ankò</Text>
            ) : (
              <YStack gap="$2">
                {reservation.consumptions.map((c, i) => (
                  <XStack key={i} justifyContent="space-between" alignItems="center">
                    <XStack alignItems="center" gap="$2" flex={1}>
                      <Text color="#888" fontSize={11}>{c.quantity}x</Text>
                      <Text color="#ccc" fontSize={12} numberOfLines={1}>{c.name}</Text>
                    </XStack>
                    <Text color="white" fontSize={12} fontWeight="600">{formatHTG(c.quantity * c.unitPrice)}</Text>
                  </XStack>
                ))}
                <YStack height={1} backgroundColor="#333" />
                <XStack justifyContent="space-between">
                  <Text color="#888" fontSize={12}>Total konsòmasyon</Text>
                  <Text color="#e94560" fontSize={13} fontWeight="700">{formatHTG(reservation.consumptionTotal)}</Text>
                </XStack>
              </YStack>
            )}
          </Card>
        )}

        {/* ═══ FAKTIRASYON ═══ */}
        {reservation && (
          <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#e9456033" marginBottom="$3">
            <XStack alignItems="center" gap="$2" marginBottom="$3">
              <Ionicons name="receipt" size={18} color="#e94560" />
              <Text color="white" fontSize={14} fontWeight="600">Fakti</Text>
            </XStack>

            <YStack gap="$2">
              <XStack justifyContent="space-between">
                <Text color="#888" fontSize={12}>Chanm ({STAY_TYPE_CONFIG[reservation.stayType].label})</Text>
                <Text color="#ccc" fontSize={12}>{formatHTG(reservation.roomCharge)}</Text>
              </XStack>
              {reservation.consumptionTotal > 0 && (
                <XStack justifyContent="space-between">
                  <Text color="#888" fontSize={12}>Konsòmasyon</Text>
                  <Text color="#ccc" fontSize={12}>{formatHTG(reservation.consumptionTotal)}</Text>
                </XStack>
              )}
              {reservation.extraCharges > 0 && (
                <XStack justifyContent="space-between">
                  <Text color="#f39c12" fontSize={12}>Chaj siplemantè</Text>
                  <Text color="#f39c12" fontSize={12}>{formatHTG(reservation.extraCharges)}</Text>
                </XStack>
              )}
              {reservation.discount > 0 && (
                <XStack justifyContent="space-between">
                  <Text color="#27ae60" fontSize={12}>Rediksyon (-{reservation.discount}%)</Text>
                  <Text color="#27ae60" fontSize={12}>
                    -{formatHTG(Math.round((reservation.roomCharge + reservation.consumptionTotal + reservation.extraCharges) * reservation.discount / 100))}
                  </Text>
                </XStack>
              )}
              <XStack justifyContent="space-between">
                <Text color="#888" fontSize={12}>Taks ({(HOTEL_CONFIG.taxRate * 100).toFixed(0)}%)</Text>
                <Text color="#ccc" fontSize={12}>{formatHTG(reservation.tax)}</Text>
              </XStack>
              <YStack height={1} backgroundColor="#e9456033" />
              <XStack justifyContent="space-between">
                <Text color="white" fontSize={18} fontWeight="700">Total</Text>
                <Text color="#e94560" fontSize={18} fontWeight="800">{formatHTG(reservation.grandTotal)}</Text>
              </XStack>
              <Text color="#555" fontSize={10} textAlign="right">
                ≈ {formatUSD(Math.round(reservation.grandTotal / HOTEL_CONFIG.usdRate))}
              </Text>
            </YStack>

            {/* Discount input */}
            {reservation.discount === 0 && (
              <YStack marginTop="$3" paddingTop="$2" borderTopWidth={1} borderTopColor="#333">
                <Text color="#888" fontSize={11} marginBottom="$1">Rediksyon (% maks {HOTEL_CONFIG.maxDiscount})</Text>
                <XStack gap="$2">
                  <Input
                    flex={1}
                    value={discountPercent}
                    onChangeText={setDiscountPercent}
                    placeholder="Ex: 10"
                    keyboardType="numeric"
                    backgroundColor="#0a0a1a"
                    borderColor="#333"
                    color="white"
                    placeholderTextColor="#555"
                    borderRadius="$2"
                    fontSize={13}
                  />
                  <TouchableOpacity onPress={handleApplyDiscount}>
                    <YStack backgroundColor="#27ae6022" borderWidth={1} borderColor="#27ae60" borderRadius="$2" padding="$2">
                      <Text color="#27ae60" fontSize={11}>Aplike</Text>
                    </YStack>
                  </TouchableOpacity>
                </XStack>
              </YStack>
            )}
          </Card>
        )}

        {/* ═══ AKSYON CHANM (PA GEN REZÈVASYON) ═══ */}
        {!reservation && (
          <YStack gap="$3">
            {room.status === 'disponib' && (
              <Button
                backgroundColor="#e94560"
                pressStyle={{ backgroundColor: '#d63851', scale: 0.98 }}
                height={50}
                borderRadius="$3"
                onPress={() => router.push({ pathname: '/(main)/checkin', params: { roomId: room.id } })}
              >
                <XStack alignItems="center" gap="$2">
                  <Ionicons name="log-in-outline" size={20} color="white" />
                  <Text color="white" fontSize={14} fontWeight="700">Nouvo Check-in</Text>
                </XStack>
              </Button>
            )}

            {room.status === 'antreti' && (
              <YStack gap="$2">
                <Button
                  backgroundColor="#27ae6022" borderColor="#27ae60" borderWidth={1}
                  pressStyle={{ backgroundColor: '#27ae6033' }}
                  height={44} borderRadius="$3"
                  onPress={() => { updateRoomStatus(room.id, 'disponib'); Alert.alert('Siksè', 'Chanm disponib!'); }}
                >
                  <XStack alignItems="center" gap="$2">
                    <Ionicons name="checkmark-circle" size={18} color="#27ae60" />
                    <Text color="#27ae60" fontSize={13} fontWeight="600">Make kòm Pwòp</Text>
                  </XStack>
                </Button>
                <Button
                  backgroundColor="#f39c1222" borderColor="#f39c12" borderWidth={1}
                  pressStyle={{ backgroundColor: '#f39c1233' }}
                  height={44} borderRadius="$3"
                  onPress={handleRequestHousekeeping}
                >
                  <XStack alignItems="center" gap="$2">
                    <Ionicons name="brush-outline" size={16} color="#f39c12" />
                    <Text color="#f39c12" fontSize={13} fontWeight="600">Mande Menaj</Text>
                  </XStack>
                </Button>
              </YStack>
            )}

            <Button
              backgroundColor={room.status === 'bloke' ? '#27ae6022' : '#e7455022'}
              borderColor={room.status === 'bloke' ? '#27ae60' : '#e94560'}
              borderWidth={1}
              pressStyle={{ opacity: 0.7 }}
              height={44} borderRadius="$3"
              onPress={handleBlockUnblock}
            >
              <XStack alignItems="center" gap="$2">
                <Ionicons name={room.status === 'bloke' ? 'lock-open' : 'lock-closed'} size={16} color={room.status === 'bloke' ? '#27ae60' : '#e94560'} />
                <Text color={room.status === 'bloke' ? '#27ae60' : '#e94560'} fontSize={13} fontWeight="600">
                  {room.status === 'bloke' ? 'Debloke Chanm' : 'Bloke Chanm'}
                </Text>
              </XStack>
            </Button>
          </YStack>
        )}
      </ScrollView>

      {/* ═══ BOTTOM: CHECK-OUT ═══ */}
      {reservation && (
        <YStack backgroundColor="#1a1a2e" padding="$3" paddingHorizontal="$4" borderTopWidth={1} borderTopColor="#333">
          {showCheckout ? (
            <YStack gap="$3">
              <Text color="white" fontSize={14} fontWeight="600">Metòd peman:</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <XStack gap="$2">
                  {PAYMENT_METHODS.map(pm => (
                    <TouchableOpacity key={pm.key} onPress={() => setPaymentMethod(pm.key)}>
                      <YStack
                        backgroundColor={paymentMethod === pm.key ? '#e9456022' : '#0a0a1a'}
                        borderWidth={paymentMethod === pm.key ? 2 : 1}
                        borderColor={paymentMethod === pm.key ? '#e94560' : '#333'}
                        borderRadius="$3"
                        paddingHorizontal="$3"
                        paddingVertical="$2"
                        alignItems="center"
                        minWidth={70}
                      >
                        <Ionicons name={pm.ionicon as any} size={20} color={paymentMethod === pm.key ? '#e94560' : '#888'} />
                        <Text color={paymentMethod === pm.key ? '#e94560' : '#888'} fontSize={9} fontWeight="600">{pm.label}</Text>
                      </YStack>
                    </TouchableOpacity>
                  ))}
                </XStack>
              </ScrollView>

              <XStack gap="$2">
                <Button
                  flex={1}
                  backgroundColor="#333"
                  pressStyle={{ backgroundColor: '#444' }}
                  height={44} borderRadius="$3"
                  onPress={() => setShowCheckout(false)}
                >
                  <Text color="white" fontSize={13}>Anile</Text>
                </Button>
                <Button
                  flex={2}
                  backgroundColor="#e94560"
                  pressStyle={{ backgroundColor: '#d63851', scale: 0.98 }}
                  height={44} borderRadius="$3"
                  onPress={handleCheckOut}
                >
                  <XStack alignItems="center" gap="$2">
                    <Ionicons name="log-out-outline" size={18} color="white" />
                    <Text color="white" fontSize={14} fontWeight="700">Check-out — {formatHTG(reservation.grandTotal)}</Text>
                  </XStack>
                </Button>
              </XStack>
            </YStack>
          ) : (
            <XStack gap="$2">
              <Button
                flex={1}
                backgroundColor="#3498db22" borderColor="#3498db" borderWidth={1}
                pressStyle={{ backgroundColor: '#3498db33' }}
                height={48} borderRadius="$3"
                onPress={() => router.push({ pathname: '/(main)/room-service', params: { roomId: room.id } })}
              >
                <XStack alignItems="center" gap="$1">
                  <Ionicons name="restaurant" size={16} color="#3498db" />
                  <Text color="#3498db" fontSize={12} fontWeight="600">Room Service</Text>
                </XStack>
              </Button>
              <Button
                flex={2}
                backgroundColor="#e94560"
                pressStyle={{ backgroundColor: '#d63851', scale: 0.98 }}
                height={48} borderRadius="$3"
                onPress={() => setShowCheckout(true)}
              >
                <XStack alignItems="center" gap="$2">
                  <Ionicons name="log-out-outline" size={18} color="white" />
                  <Text color="white" fontSize={14} fontWeight="700">Check-out</Text>
                </XStack>
              </Button>
            </XStack>
          )}
        </YStack>
      )}
    </YStack>
  );
}
