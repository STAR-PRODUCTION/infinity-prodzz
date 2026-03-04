// ============================================================
// APT Hotel - Check-in Screen
// Flò: Chwazi tip séjour → Chwazi chanm → Enfòmasyon kliyan → Konfime
// ============================================================

import React, { useState, useMemo } from 'react';
import { FlatList, TouchableOpacity, Alert, Dimensions, KeyboardAvoidingView, Platform } from 'react-native';
import { YStack, XStack, Text, Button, Card, ScrollView, Input, H4 } from 'tamagui';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useHotel } from '../../src/contexts/HotelContext';
import {
  HOTEL_CONFIG, formatHTG, getRoomPrice,
  CATEGORY_CONFIG, STAY_TYPE_CONFIG,
  type HotelRoom, type StayType, type RoomCategory,
} from '../../src/data/mockData';

const { width } = Dimensions.get('window');

type Step = 'stay_type' | 'select_room' | 'guest_info' | 'confirm';

export default function CheckInScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ roomId?: string }>();
  const { rooms, guests, checkIn, getAvailableRooms } = useHotel();

  // ═══ STATE ═══
  const [step, setStep] = useState<Step>(params.roomId ? 'stay_type' : 'stay_type');
  const [stayType, setStayType] = useState<StayType | null>(null);
  const [duration, setDuration] = useState<number>(1);
  const [selectedRoom, setSelectedRoom] = useState<HotelRoom | null>(
    params.roomId ? rooms.find(r => r.id === params.roomId) || null : null
  );
  const [filterCategory, setFilterCategory] = useState<RoomCategory | 'all'>('all');
  const [guestFirstName, setGuestFirstName] = useState('');
  const [guestLastName, setGuestLastName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestIdNumber, setGuestIdNumber] = useState('');
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [specialRequests, setSpecialRequests] = useState('');

  const availableRooms = useMemo(() => {
    let r = getAvailableRooms();
    if (filterCategory !== 'all') {
      r = r.filter(room => room.category === filterCategory);
    }
    return r;
  }, [filterCategory, getAvailableRooms]);

  const isWeekend = [0, 5, 6].includes(new Date().getDay());
  const calculatedPrice = selectedRoom && stayType
    ? getRoomPrice(selectedRoom, stayType, duration, isWeekend)
    : 0;
  const tax = Math.round(calculatedPrice * HOTEL_CONFIG.taxRate);
  const total = calculatedPrice + tax;

  // ═══ NAVIGATION ETAP ═══
  const goNext = () => {
    if (step === 'stay_type' && stayType) {
      setStep(selectedRoom ? 'guest_info' : 'select_room');
    } else if (step === 'select_room' && selectedRoom) {
      setStep('guest_info');
    } else if (step === 'guest_info') {
      if (!guestFirstName.trim() || !guestLastName.trim()) {
        Alert.alert('Enfòmasyon Manke', 'Mete non kliyan an.');
        return;
      }
      setStep('confirm');
    }
  };

  const goBack = () => {
    if (step === 'confirm') setStep('guest_info');
    else if (step === 'guest_info') setStep(selectedRoom ? 'select_room' : 'stay_type');
    else if (step === 'select_room') setStep('stay_type');
    else router.back();
  };

  const handleConfirmCheckIn = () => {
    if (!selectedRoom || !stayType) return;
    Alert.alert(
      'Konfime Check-in',
      `Chanm ${selectedRoom.roomNumber}\n${STAY_TYPE_CONFIG[stayType].label} — ${
        stayType === 'courte_duree' ? `${duration}h` : `${duration} nwit`
      }\nKliyan: ${guestFirstName} ${guestLastName}\nTotal: ${formatHTG(total)}`,
      [
        { text: 'Anile', style: 'cancel' },
        {
          text: 'Konfime',
          onPress: () => {
            checkIn(
              selectedRoom.id,
              { firstName: guestFirstName, lastName: guestLastName, phone: guestPhone, idNumber: guestIdNumber || undefined },
              stayType,
              duration,
              numberOfGuests,
              specialRequests || undefined
            );
            Alert.alert(
              'Check-in Reyisi!',
              `Chanm ${selectedRoom.roomNumber} asiye bay ${guestFirstName} ${guestLastName}.\n\n${
                stayType === 'courte_duree' ? `Konte àrebour: ${duration}h` : `${duration} nwit`
              }`,
              [{ text: 'OK', onPress: () => router.replace('/(main)') }]
            );
          },
        },
      ]
    );
  };

  // ═══ ETAP 1: CHWAZI TIP SÉJOUR ═══
  const renderStayTypeStep = () => (
    <YStack gap="$4" padding="$4">
      <YStack alignItems="center" gap="$2">
        <Ionicons name="business" size={40} color="#e94560" />
        <Text color="white" fontSize={20} fontWeight="700">Ki tip séjour?</Text>
        <Text color="#888" fontSize={13}>Chwazi tip séjour kliyan an</Text>
      </YStack>

      {/* 3 tip séjour */}
      {(Object.entries(STAY_TYPE_CONFIG) as [StayType, typeof STAY_TYPE_CONFIG[StayType]][]).map(([key, conf]) => (
        <TouchableOpacity key={key} onPress={() => setStayType(key)} activeOpacity={0.7}>
          <Card
            backgroundColor={stayType === key ? conf.color + '15' : '#1a1a2e'}
            borderRadius="$4"
            padding="$4"
            borderWidth={stayType === key ? 2 : 1}
            borderColor={stayType === key ? conf.color : '#333'}
          >
            <XStack alignItems="center" gap="$3">
              <YStack
                width={50}
                height={50}
                borderRadius={14}
                backgroundColor={conf.color + '22'}
                alignItems="center"
                justifyContent="center"
              >
                <Ionicons name={conf.ionicon as any} size={28} color={conf.color} />
              </YStack>
              <YStack flex={1}>
                <Text color="white" fontSize={16} fontWeight="700">{conf.label}</Text>
                <Text color="#888" fontSize={12}>
                  {key === 'nuit' && 'Check-out demen maten 12h'}
                  {key === 'courte_duree' && 'Chwazi dire: 1h, 2h, 3h, plis'}
                  {key === 'long_sejour' && 'Antre dat depa — plizyè jou'}
                </Text>
              </YStack>
              {stayType === key && (
                <Ionicons name="checkmark-circle" size={24} color={conf.color} />
              )}
            </XStack>
          </Card>
        </TouchableOpacity>
      ))}

      {/* ═══ CHWAZI DIRE (Kout Dire / Nwit / Long) ═══ */}
      {stayType && (
        <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$4" borderColor="#333" borderWidth={1}>
          <Text color="white" fontSize={14} fontWeight="600" marginBottom="$3">
            {stayType === 'courte_duree' ? 'Konbyen lè?' :
             stayType === 'nuit' ? 'Konbyen nwit?' :
             'Konbyen jou?'}
          </Text>

          <XStack gap="$2" flexWrap="wrap" justifyContent="center">
            {(stayType === 'courte_duree'
              ? [1, 2, 3, 4, 5, 6]
              : stayType === 'nuit'
              ? [1, 2, 3, 5, 7]
              : [3, 5, 7, 14, 30]
            ).map(d => (
              <TouchableOpacity key={d} onPress={() => setDuration(d)}>
                <YStack
                  width={60}
                  height={50}
                  borderRadius="$3"
                  backgroundColor={duration === d ? '#e9456022' : '#0f0f23'}
                  borderWidth={duration === d ? 2 : 1}
                  borderColor={duration === d ? '#e94560' : '#333'}
                  alignItems="center"
                  justifyContent="center"
                >
                  <Text color={duration === d ? '#e94560' : 'white'} fontSize={18} fontWeight="700">
                    {d}
                  </Text>
                  <Text color="#888" fontSize={9}>
                    {stayType === 'courte_duree' ? 'lè' : stayType === 'nuit' ? 'nwit' : 'jou'}
                  </Text>
                </YStack>
              </TouchableOpacity>
            ))}
          </XStack>
        </Card>
      )}
    </YStack>
  );

  // ═══ ETAP 2: CHWAZI CHANM ═══
  const renderSelectRoomStep = () => (
    <YStack gap="$3" padding="$4">
      <YStack>
        <Text color="white" fontSize={18} fontWeight="700">Chwazi yon chanm</Text>
        <Text color="#888" fontSize={12}>
          {stayType && `${STAY_TYPE_CONFIG[stayType].label} — ${duration} ${
            stayType === 'courte_duree' ? 'lè' : 'nwit'
          }`}
        </Text>
      </YStack>

      {/* Filte pa kategori */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <XStack gap="$2">
          <TouchableOpacity onPress={() => setFilterCategory('all')}>
            <YStack
              backgroundColor={filterCategory === 'all' ? '#88888822' : 'transparent'}
              borderColor={filterCategory === 'all' ? '#888' : '#333'}
              borderWidth={1}
              borderRadius="$2"
              paddingHorizontal="$2"
              paddingVertical={6}
            >
              <Text color={filterCategory === 'all' ? '#ccc' : '#666'} fontSize={11}>Tout</Text>
            </YStack>
          </TouchableOpacity>
          {(Object.entries(CATEGORY_CONFIG) as [RoomCategory, typeof CATEGORY_CONFIG[RoomCategory]][]).map(([key, conf]) => (
            <TouchableOpacity key={key} onPress={() => setFilterCategory(key)}>
              <YStack
                backgroundColor={filterCategory === key ? conf.color + '22' : 'transparent'}
                borderColor={filterCategory === key ? conf.color : '#333'}
                borderWidth={1}
                borderRadius="$2"
                paddingHorizontal="$2"
                paddingVertical={6}
              >
                <XStack alignItems="center" gap={4}>
                  <Ionicons name={conf.ionicon as any} size={11} color={filterCategory === key ? conf.color : '#666'} />
                  <Text color={filterCategory === key ? conf.color : '#666'} fontSize={11}>
                    {conf.label}
                  </Text>
                </XStack>
              </YStack>
            </TouchableOpacity>
          ))}
        </XStack>
      </ScrollView>

      {/* Lis chanm disponib */}
      {availableRooms.length === 0 ? (
        <YStack alignItems="center" padding="$6" gap="$2">
          <Ionicons name="bed-outline" size={40} color="#555" />
          <Text color="#888" fontSize={14}>Pa gen chanm disponib nan kategori sa a</Text>
        </YStack>
      ) : (
        <YStack gap="$2">
          {availableRooms.map(room => {
            const catConf = CATEGORY_CONFIG[room.category];
            const price = stayType ? getRoomPrice(room, stayType, duration, isWeekend) : room.rates.nuit;
            const isSelected = selectedRoom?.id === room.id;

            return (
              <TouchableOpacity key={room.id} onPress={() => setSelectedRoom(room)} activeOpacity={0.7}>
                <Card
                  backgroundColor={isSelected ? '#e9456015' : '#1a1a2e'}
                  borderRadius="$3"
                  padding="$3"
                  borderWidth={isSelected ? 2 : 1}
                  borderColor={isSelected ? '#e94560' : '#333'}
                >
                  <XStack justifyContent="space-between" alignItems="center">
                    <XStack alignItems="center" gap="$3">
                      <YStack
                        width={44}
                        height={44}
                        borderRadius={12}
                        backgroundColor={catConf.color + '22'}
                        alignItems="center"
                        justifyContent="center"
                      >
                        <Ionicons name={catConf.ionicon as any} size={22} color={catConf.color} />
                      </YStack>
                      <YStack>
                        <XStack alignItems="center" gap="$2">
                          <Text color="white" fontSize={16} fontWeight="700">Chanm {room.roomNumber}</Text>
                          <YStack backgroundColor={catConf.color + '22'} paddingHorizontal={6} paddingVertical={1} borderRadius={6}>
                            <Text color={catConf.color} fontSize={9} fontWeight="600">{catConf.label}</Text>
                          </YStack>
                        </XStack>
                        <Text color="#888" fontSize={11}>{room.description}</Text>
                        <XStack gap="$2" marginTop={2}>
                          <Text color="#555" fontSize={10}>Etaj {room.floor} • {room.building}</Text>
                          <Text color="#555" fontSize={10}>•</Text>
                          <Text color="#555" fontSize={10}>Maks {room.capacity} moun</Text>
                        </XStack>
                        <XStack gap={6} marginTop={4} alignItems="center">
                          {room.hasAC && <XStack alignItems="center" gap={2}><Ionicons name="snow" size={10} color="#3498db" /><Text fontSize={10} color="#3498db">AC</Text></XStack>}
                          {room.hasTV && <XStack alignItems="center" gap={2}><Ionicons name="tv-outline" size={10} color="#888" /><Text fontSize={10} color="#888">TV</Text></XStack>}
                          {room.hasWifi && <XStack alignItems="center" gap={2}><Ionicons name="wifi" size={10} color="#27ae60" /><Text fontSize={10} color="#27ae60">WiFi</Text></XStack>}
                        </XStack>
                      </YStack>
                    </XStack>

                    <YStack alignItems="flex-end">
                      <Text color="#e94560" fontSize={16} fontWeight="700">{price.toLocaleString()}</Text>
                      <Text color="#888" fontSize={10}>HTG</Text>
                      {isSelected && <Ionicons name="checkmark-circle" size={20} color="#e94560" />}
                    </YStack>
                  </XStack>
                </Card>
              </TouchableOpacity>
            );
          })}
        </YStack>
      )}
    </YStack>
  );

  // ═══ ETAP 3: ENFÒMASYON KLIYAN ═══
  const renderGuestInfoStep = () => (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <YStack gap="$3" padding="$4">
        <YStack>
          <Text color="white" fontSize={18} fontWeight="700">Enfòmasyon Kliyan</Text>
          <Text color="#888" fontSize={12}>Jis non obligatwa — ID opsyonèl</Text>
        </YStack>

        {/* Kliyan egzistan? */}
        {guests.filter(g => !g.isBlocked).length > 0 && (
          <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#333" borderWidth={1}>
            <Text color="#888" fontSize={11} marginBottom="$2">Kliyan ki deja egziste:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <XStack gap="$2">
                {guests.filter(g => !g.isBlocked).slice(0, 8).map(g => (
                  <TouchableOpacity
                    key={g.id}
                    onPress={() => {
                      setGuestFirstName(g.firstName);
                      setGuestLastName(g.lastName);
                      setGuestPhone(g.phoneNumber);
                      setGuestIdNumber(g.idNumber || '');
                    }}
                  >
                    <YStack
                      backgroundColor="#0f0f23"
                      borderRadius="$2"
                      paddingHorizontal="$2"
                      paddingVertical="$1"
                      borderWidth={1}
                      borderColor={guestPhone === g.phoneNumber ? '#e94560' : '#333'}
                    >
                      <Text color="white" fontSize={11} fontWeight="600">{g.firstName} {g.lastName}</Text>
                      <XStack alignItems="center" gap={3}>
                        {g.isVIP && <XStack alignItems="center" gap={2}><Ionicons name="star" size={8} color="#f1c40f" /><Text fontSize={8} color="#f1c40f">VIP</Text></XStack>}
                        {g.isRegular && <Ionicons name="repeat" size={8} color="#3498db" />}
                        <Text color="#555" fontSize={9}>{g.totalVisits} vizit</Text>
                      </XStack>
                    </YStack>
                  </TouchableOpacity>
                ))}
              </XStack>
            </ScrollView>
          </Card>
        )}

        {/* Fòm kliyan */}
        <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$4" borderColor="#333" borderWidth={1} gap="$3">
          <YStack gap="$1">
            <Text color="#888" fontSize={11}>Non *</Text>
            <Input value={guestFirstName} onChangeText={setGuestFirstName} placeholder="Premye non"
              backgroundColor="#0a0a1a" borderColor="#333" color="white" placeholderTextColor="#555" borderRadius="$2" />
          </YStack>
          <YStack gap="$1">
            <Text color="#888" fontSize={11}>Siyati *</Text>
            <Input value={guestLastName} onChangeText={setGuestLastName} placeholder="Siyati"
              backgroundColor="#0a0a1a" borderColor="#333" color="white" placeholderTextColor="#555" borderRadius="$2" />
          </YStack>
          <YStack gap="$1">
            <Text color="#888" fontSize={11}>Telefòn</Text>
            <Input value={guestPhone} onChangeText={setGuestPhone} placeholder="+509 3456 7890" keyboardType="phone-pad"
              backgroundColor="#0a0a1a" borderColor="#333" color="white" placeholderTextColor="#555" borderRadius="$2" />
          </YStack>
          <YStack gap="$1">
            <Text color="#888" fontSize={11}>ID / CIN / Paspò (opsyonèl)</Text>
            <Input value={guestIdNumber} onChangeText={setGuestIdNumber} placeholder="Nimewo ID"
              backgroundColor="#0a0a1a" borderColor="#333" color="white" placeholderTextColor="#555" borderRadius="$2" />
          </YStack>
          <YStack gap="$1">
            <Text color="#888" fontSize={11}>Kantite moun</Text>
            <XStack gap="$2" alignItems="center">
              {[1, 2, 3, 4].map(n => (
                <TouchableOpacity key={n} onPress={() => setNumberOfGuests(n)}>
                  <YStack
                    width={44}
                    height={40}
                    borderRadius="$2"
                    backgroundColor={numberOfGuests === n ? '#e9456022' : '#0f0f23'}
                    borderWidth={numberOfGuests === n ? 1 : 0}
                    borderColor="#e94560"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Text color={numberOfGuests === n ? '#e94560' : '#888'} fontSize={16} fontWeight="600">{n}</Text>
                  </YStack>
                </TouchableOpacity>
              ))}
            </XStack>
          </YStack>
          <YStack gap="$1">
            <Text color="#888" fontSize={11}>Demand espesyal (opsyonèl)</Text>
            <Input value={specialRequests} onChangeText={setSpecialRequests} placeholder="Ex: chanm trankil, towèl siplemantè..."
              backgroundColor="#0a0a1a" borderColor="#333" color="white" placeholderTextColor="#555" borderRadius="$2" />
          </YStack>
        </Card>
      </YStack>
    </KeyboardAvoidingView>
  );

  // ═══ ETAP 4: KONFIME ═══
  const renderConfirmStep = () => (
    <YStack gap="$4" padding="$4">
      <YStack alignItems="center" gap="$2">
        <Ionicons name="checkmark-circle" size={40} color="#27ae60" />
        <Text color="white" fontSize={20} fontWeight="700">Konfime Check-in</Text>
      </YStack>

      {/* Rezime */}
      <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderColor="#e9456033" borderWidth={2}>
        <YStack gap="$3">
          {/* Chanm */}
          <XStack justifyContent="space-between">
            <Text color="#888" fontSize={13}>Chanm</Text>
            <Text color="white" fontSize={14} fontWeight="700">{selectedRoom?.roomNumber} — {CATEGORY_CONFIG[selectedRoom?.category || 'standard'].label}</Text>
          </XStack>
          <XStack justifyContent="space-between">
            <Text color="#888" fontSize={13}>Etaj / Batiman</Text>
            <Text color="#ccc" fontSize={13}>{selectedRoom?.floor} / {selectedRoom?.building}</Text>
          </XStack>

          <YStack height={1} backgroundColor="#333" />

          {/* Séjour */}
          <XStack justifyContent="space-between">
            <Text color="#888" fontSize={13}>Tip séjour</Text>
            <XStack alignItems="center" gap="$1">
              <Ionicons name={STAY_TYPE_CONFIG[stayType!].ionicon as any} size={14} color={STAY_TYPE_CONFIG[stayType!].color} />
              <Text color={STAY_TYPE_CONFIG[stayType!].color} fontSize={14} fontWeight="600">
                {STAY_TYPE_CONFIG[stayType!].label}
              </Text>
            </XStack>
          </XStack>
          <XStack justifyContent="space-between">
            <Text color="#888" fontSize={13}>Dire</Text>
            <Text color="white" fontSize={14}>
              {stayType === 'courte_duree' ? `${duration} lè` : `${duration} nwit`}
            </Text>
          </XStack>

          <YStack height={1} backgroundColor="#333" />

          {/* Kliyan */}
          <XStack justifyContent="space-between">
            <Text color="#888" fontSize={13}>Kliyan</Text>
            <Text color="white" fontSize={14} fontWeight="600">{guestFirstName} {guestLastName}</Text>
          </XStack>
          {guestPhone && (
            <XStack justifyContent="space-between">
              <Text color="#888" fontSize={13}>Telefòn</Text>
              <Text color="#ccc" fontSize={13}>{guestPhone}</Text>
            </XStack>
          )}
          <XStack justifyContent="space-between">
            <Text color="#888" fontSize={13}>Moun</Text>
            <Text color="#ccc" fontSize={13}>{numberOfGuests}</Text>
          </XStack>

          <YStack height={1} backgroundColor="#333" />

          {/* Total */}
          <XStack justifyContent="space-between">
            <Text color="#888" fontSize={13}>Tarif chanm</Text>
            <Text color="#ccc" fontSize={13}>{formatHTG(calculatedPrice)}</Text>
          </XStack>
          <XStack justifyContent="space-between">
            <Text color="#888" fontSize={13}>Taks ({(HOTEL_CONFIG.taxRate * 100).toFixed(0)}%)</Text>
            <Text color="#ccc" fontSize={13}>{formatHTG(tax)}</Text>
          </XStack>
          <YStack height={1} backgroundColor="#333" />
          <XStack justifyContent="space-between">
            <Text color="white" fontSize={18} fontWeight="700">Total</Text>
            <Text color="#e94560" fontSize={18} fontWeight="700">{formatHTG(total)}</Text>
          </XStack>
        </YStack>
      </Card>

      {isWeekend && (
        <XStack backgroundColor="#f39c1215" borderRadius="$2" padding="$2" gap="$2" alignItems="center">
          <Ionicons name="calendar" size={14} color="#f39c12" />
          <Text color="#f39c12" fontSize={11}>Tarif fin de semaine aplike</Text>
        </XStack>
      )}
    </YStack>
  );

  // ═══ PROGRESS BAR ═══
  const steps: Step[] = ['stay_type', 'select_room', 'guest_info', 'confirm'];
  const currentIdx = steps.indexOf(step);

  const canProceed =
    (step === 'stay_type' && stayType !== null) ||
    (step === 'select_room' && selectedRoom !== null) ||
    (step === 'guest_info' && guestFirstName.trim() && guestLastName.trim()) ||
    step === 'confirm';

  return (
    <YStack flex={1} backgroundColor="#0a0a1a">
      {/* ═══ HEADER + PROGRESS ═══ */}
      <YStack backgroundColor="#1a1a2e" paddingTop="$2" paddingBottom="$3" paddingHorizontal="$4" borderBottomWidth={1} borderBottomColor="#333">
        <XStack justifyContent="space-between" alignItems="center" marginBottom="$3">
          <TouchableOpacity onPress={goBack}>
            <XStack alignItems="center" gap="$1">
              <Ionicons name="arrow-back" size={20} color="#e94560" />
              <Text color="#e94560" fontSize={13}>Retounen</Text>
            </XStack>
          </TouchableOpacity>
          <Text color="white" fontSize={16} fontWeight="700">
            {step === 'stay_type' && 'Tip Séjour'}
            {step === 'select_room' && 'Chwazi Chanm'}
            {step === 'guest_info' && 'Kliyan'}
            {step === 'confirm' && 'Konfime'}
          </Text>
          <Text color="#888" fontSize={12}>{currentIdx + 1}/4</Text>
        </XStack>

        {/* Progress bar */}
        <XStack gap="$1">
          {steps.map((s, i) => (
            <YStack
              key={s}
              flex={1}
              height={3}
              borderRadius={2}
              backgroundColor={i <= currentIdx ? '#e94560' : '#333'}
            />
          ))}
        </XStack>
      </YStack>

      {/* ═══ CONTENU ETAP ═══ */}
      <ScrollView flex={1}>
        {step === 'stay_type' && renderStayTypeStep()}
        {step === 'select_room' && renderSelectRoomStep()}
        {step === 'guest_info' && renderGuestInfoStep()}
        {step === 'confirm' && renderConfirmStep()}
      </ScrollView>

      {/* ═══ BOTTOM ACTION ═══ */}
      <YStack backgroundColor="#1a1a2e" padding="$3" paddingHorizontal="$4" borderTopWidth={1} borderTopColor="#333">
        <Button
          backgroundColor={step === 'confirm' ? '#27ae60' : '#e94560'}
          pressStyle={{ backgroundColor: step === 'confirm' ? '#219a52' : '#d63851', scale: 0.98 }}
          height={50}
          borderRadius="$4"
          disabled={!canProceed}
          opacity={canProceed ? 1 : 0.5}
          onPress={step === 'confirm' ? handleConfirmCheckIn : goNext}
        >
          <XStack alignItems="center" gap="$2">
            <Ionicons
              name={step === 'confirm' ? 'checkmark-circle' : 'arrow-forward'}
              size={20}
              color="white"
            />
            <Text color="white" fontSize={16} fontWeight="700">
              {step === 'confirm' ? 'Konfime Check-in' : 'Kontinye'}
            </Text>
          </XStack>
        </Button>
      </YStack>
    </YStack>
  );
}
