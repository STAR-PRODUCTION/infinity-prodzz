// ============================================================
// APT Hotel - Dashboard Kasyè (Home)
// Wè tout chanm an tan reyèl, stats, konte àrebour CD
// ============================================================

import React, { useState } from 'react';
import { FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { YStack, XStack, Text, Button, Card, ScrollView, H4 } from 'tamagui';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useHotel } from '../../src/contexts/HotelContext';
import {
  HOTEL_CONFIG, formatHTG, getTimeRemaining,
  CATEGORY_CONFIG, ROOM_STATUS_CONFIG, STAY_TYPE_CONFIG,
  type HotelRoom, type HotelReservation,
} from '../../src/data/mockData';

const { width } = Dimensions.get('window');
const ROOM_CARD_W = (width - 56) / 3;

export default function DashboardScreen() {
  const router = useRouter();
  const { rooms, reservations, stats, housekeeping, getReservationForRoom, getCDReservations, cashierName } = useHotel();
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const cdReservations = getCDReservations();
  const now = new Date();
  const timeStr = now.toLocaleTimeString('fr-HT', { hour: '2-digit', minute: '2-digit' });

  const filteredRooms = filterStatus === 'all'
    ? rooms
    : rooms.filter(r => r.status === filterStatus);

  const renderRoomCard = ({ item: room }: { item: HotelRoom }) => {
    const statusConf = ROOM_STATUS_CONFIG[room.status];
    const catConf = CATEGORY_CONFIG[room.category];
    const reservation = getReservationForRoom(room.id);
    const isCD = reservation?.stayType === 'courte_duree';
    const remaining = reservation ? getTimeRemaining(reservation.expectedCheckOutTime) : null;

    return (
      <TouchableOpacity
        onPress={() => {
          if (room.status === 'disponib') {
            router.push({ pathname: '/(main)/checkin', params: { roomId: room.id } });
          } else if (reservation) {
            router.push({ pathname: '/(main)/room-detail', params: { reservationId: reservation.id } });
          }
        }}
        activeOpacity={0.7}
      >
        <YStack
          width={ROOM_CARD_W}
          backgroundColor={
            room.status === 'ekspire' ? '#e74c3c15' :
            room.status === 'okipe' ? '#e9456012' :
            room.status === 'antreti' ? '#f39c1212' :
            room.status === 'bloke' ? '#88888812' :
            '#1a1a2e'
          }
          borderRadius="$3"
          borderWidth={room.status === 'ekspire' ? 2 : 1}
          borderColor={
            room.status === 'ekspire' ? '#e74c3c' :
            room.status === 'okipe' ? '#e9456033' :
            '#333'
          }
          padding="$2"
          gap={4}
        >
          {/* Header: nimewo + kategori */}
          <XStack justifyContent="space-between" alignItems="center">
            <Text color="white" fontSize={16} fontWeight="700">{room.roomNumber}</Text>
            <YStack
              backgroundColor={catConf.color + '22'}
              paddingHorizontal={5}
              paddingVertical={1}
              borderRadius={6}
            >
              <Text color={catConf.color} fontSize={8} fontWeight="600">{catConf.label}</Text>
            </YStack>
          </XStack>

          {/* Emoji + estati */}
          <YStack alignItems="center" paddingVertical={4}>
            <Ionicons name={catConf.ionicon as any} size={24} color={catConf.color} />
            <YStack
              backgroundColor={statusConf.color + '22'}
              paddingHorizontal="$1"
              paddingVertical={2}
              borderRadius="$1"
              marginTop={4}
            >
              <XStack alignItems="center" gap={3}>
                <Ionicons name={statusConf.ionicon as any} size={9} color={statusConf.color} />
                <Text color={statusConf.color} fontSize={9} fontWeight="600">
                  {statusConf.label}
                </Text>
              </XStack>
            </YStack>
          </YStack>

          {/* Konte àrebour pou CD */}
          {isCD && remaining && (
            <YStack
              backgroundColor={remaining.isExpired ? '#e74c3c33' : '#f39c1222'}
              borderRadius="$1"
              padding={3}
              alignItems="center"
            >
              <Text
                color={remaining.isExpired ? '#e74c3c' : '#f39c12'}
                fontSize={12}
                fontWeight="700"
                letterSpacing={1}
              >
                {remaining.isExpired ? '-' : ''}
                {remaining.hours > 0 ? `${remaining.hours}h ` : ''}
                {remaining.minutes}m {remaining.seconds}s
              </Text>
            </YStack>
          )}

          {/* Enfòmasyon kliyan */}
          {reservation && (
            <YStack gap={2}>
              <Text color="#ccc" fontSize={9} numberOfLines={1}>
                {reservation.guestName}
              </Text>
              <XStack alignItems="center" gap={3}>
                <Ionicons name={STAY_TYPE_CONFIG[reservation.stayType].ionicon as any} size={8} color="#888" />
                <Text color="#888" fontSize={8}>
                  {STAY_TYPE_CONFIG[reservation.stayType].label}
                </Text>
              </XStack>
            </YStack>
          )}

          {/* Amenite ikon */}
          <XStack gap={3} marginTop={2}>
            {room.hasAC && <Ionicons name="snow" size={10} color="#3498db" />}
            {room.hasTV && <Ionicons name="tv-outline" size={10} color="#888" />}
            {room.hasWifi && <Ionicons name="wifi" size={10} color="#27ae60" />}
          </XStack>
        </YStack>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0a0a1a' }}>
      <YStack padding="$4" gap="$4">

        {/* ═══ HEADER ═══ */}
        <XStack justifyContent="space-between" alignItems="center">
          <YStack>
            <Text color="white" fontSize={22} fontWeight="700">Bonjou, {cashierName?.split(' ')[0] || 'Kasyè'}</Text>
            <XStack alignItems="center" gap="$1" marginTop={2}>
              <Ionicons name="business" size={14} color="#e94560" />
              <Text color="#e94560" fontSize={13} fontWeight="600">{HOTEL_CONFIG.name}</Text>
            </XStack>
          </YStack>
          <YStack alignItems="flex-end">
            <Text color="#888" fontSize={11}>{timeStr}</Text>
            <Text color="#555" fontSize={10}>{now.toLocaleDateString('fr-HT')}</Text>
          </YStack>
        </XStack>

        {/* ═══ STATS RAPID ═══ */}
        <XStack gap="$2">
          <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#333" borderWidth={1}>
            <Text color="#888" fontSize={10}>Disponib</Text>
            <Text color="#27ae60" fontSize={20} fontWeight="700">{stats.availableRooms}</Text>
            <Text color="#555" fontSize={9}>chanm</Text>
          </Card>
          <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#333" borderWidth={1}>
            <Text color="#888" fontSize={10}>Okipe</Text>
            <Text color="#e94560" fontSize={20} fontWeight="700">{stats.occupiedRooms}</Text>
            <Text color="#555" fontSize={9}>{stats.occupancyRate}%</Text>
          </Card>
          <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#333" borderWidth={1}>
            <Text color="#888" fontSize={10}>Revni</Text>
            <Text color="#3498db" fontSize={16} fontWeight="700">{(stats.todayRevenue / 1000).toFixed(1)}K</Text>
            <Text color="#555" fontSize={9}>HTG</Text>
          </Card>
          <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#333" borderWidth={1}>
            <Text color="#888" fontSize={10}>CD Aktif</Text>
            <Text color="#f39c12" fontSize={20} fontWeight="700">{stats.activeCD}</Text>
            <Text color="#555" fontSize={9}>kout dire</Text>
          </Card>
        </XStack>

        {/* ═══ BOUTON CHECK-IN ═══ */}
        <Button
          backgroundColor="#e94560"
          height={60}
          borderRadius="$4"
          pressStyle={{ backgroundColor: '#d63851', scale: 0.98 }}
          onPress={() => router.push('/(main)/checkin')}
          elevation={4}
        >
          <XStack alignItems="center" gap="$3">
            <YStack width={38} height={38} borderRadius={10} backgroundColor="rgba(255,255,255,0.2)" alignItems="center" justifyContent="center">
              <Ionicons name="log-in" size={22} color="white" />
            </YStack>
            <YStack>
              <Text color="white" fontSize={18} fontWeight="700">Nouvo Check-in</Text>
              <Text color="rgba(255,255,255,0.7)" fontSize={11}>{stats.availableRooms} chanm disponib</Text>
            </YStack>
          </XStack>
        </Button>

        {/* ═══ ALÈT KOUT DIRE ═══ */}
        {cdReservations.length > 0 && (
          <YStack gap="$2">
            <XStack alignItems="center" gap="$2">
              <Ionicons name="timer" size={18} color="#f39c12" />
              <H4 color="#f39c12" fontSize={15}>Kout Dire Aktif</H4>
              <YStack backgroundColor="#f39c1222" paddingHorizontal="$2" paddingVertical={2} borderRadius="$2">
                <Text color="#f39c12" fontSize={11} fontWeight="700">{cdReservations.length}</Text>
              </YStack>
            </XStack>

            {cdReservations.map(res => {
              const remaining = getTimeRemaining(res.expectedCheckOutTime);
              const isUrgent = !remaining.isExpired && remaining.totalMinutes <= 15;
              return (
                <TouchableOpacity
                  key={res.id}
                  onPress={() => router.push({ pathname: '/(main)/room-detail', params: { reservationId: res.id } })}
                  activeOpacity={0.7}
                >
                  <Card
                    backgroundColor={remaining.isExpired ? '#e74c3c15' : isUrgent ? '#f39c1215' : '#1a1a2e'}
                    borderRadius="$3"
                    padding="$3"
                    borderWidth={1}
                    borderColor={remaining.isExpired ? '#e74c3c44' : isUrgent ? '#f39c1244' : '#333'}
                  >
                    <XStack justifyContent="space-between" alignItems="center">
                      <XStack alignItems="center" gap="$2">
                        <YStack
                          width={36}
                          height={36}
                          borderRadius={10}
                          backgroundColor={remaining.isExpired ? '#e74c3c22' : '#f39c1222'}
                          alignItems="center"
                          justifyContent="center"
                        >
                          <Ionicons name={remaining.isExpired ? 'alert-circle' : 'timer-outline'} size={18} color={remaining.isExpired ? '#e74c3c' : '#f39c12'} />
                        </YStack>
                        <YStack>
                          <Text color="white" fontSize={14} fontWeight="600">Chanm {res.roomNumber}</Text>
                          <Text color="#888" fontSize={11}>{res.guestName} • {res.durationHours}h</Text>
                        </YStack>
                      </XStack>

                      <YStack alignItems="flex-end">
                        <Text
                          color={remaining.isExpired ? '#e74c3c' : isUrgent ? '#f39c12' : '#27ae60'}
                          fontSize={16}
                          fontWeight="700"
                        >
                          {remaining.isExpired ? '-' : ''}
                          {remaining.hours > 0 ? `${remaining.hours}:` : ''}
                          {String(remaining.minutes).padStart(2, '0')}:{String(remaining.seconds).padStart(2, '0')}
                        </Text>
                        <Text
                          color={remaining.isExpired ? '#e74c3c' : '#888'}
                          fontSize={9}
                        >
                          {remaining.isExpired ? 'EKSPIRE!' : res.extensionCount > 0 ? `Pwolonge ×${res.extensionCount}` : 'Rete'}
                        </Text>
                      </YStack>
                    </XStack>
                  </Card>
                </TouchableOpacity>
              );
            })}
          </YStack>
        )}

        {/* ═══ HOUSEKEEPING ═══ */}
        {housekeeping.filter(h => h.status !== 'completed').length > 0 && (
          <YStack gap="$2">
            <XStack alignItems="center" gap="$2">
              <Ionicons name="brush-outline" size={16} color="#888" />
              <Text color="#888" fontSize={14} fontWeight="600">Netwayaj</Text>
              <YStack backgroundColor="#88888822" paddingHorizontal="$2" paddingVertical={2} borderRadius="$2">
                <Text color="#888" fontSize={11} fontWeight="700">{housekeeping.filter(h => h.status !== 'completed').length}</Text>
              </YStack>
            </XStack>
            {housekeeping.filter(h => h.status !== 'completed').map(task => (
              <Card key={task.id} backgroundColor="#1a1a2e" borderRadius="$2" padding="$2" borderColor="#333" borderWidth={1}>
                <XStack justifyContent="space-between" alignItems="center">
                  <XStack alignItems="center" gap="$2">
                    <Ionicons name="construct-outline" size={12} color="#f39c12" />
                    <Text color="#ccc" fontSize={12}>Chanm {task.roomNumber}</Text>
                    <Text color="#555" fontSize={10}>— {task.notes}</Text>
                  </XStack>
                  <YStack
                    backgroundColor={task.status === 'in_progress' ? '#3498db22' : '#f39c1222'}
                    paddingHorizontal="$1"
                    paddingVertical={2}
                    borderRadius="$1"
                  >
                    <Text color={task.status === 'in_progress' ? '#3498db' : '#f39c12'} fontSize={9}>
                      {task.status === 'in_progress' ? 'An Kou' : 'Pandan'}
                    </Text>
                  </YStack>
                </XStack>
              </Card>
            ))}
          </YStack>
        )}

        {/* ═══ FILTE CHANM ═══ */}
        <YStack gap="$2">
          <XStack justifyContent="space-between" alignItems="center">
            <XStack alignItems="center" gap="$2">
              <Ionicons name="grid" size={18} color="#888" />
              <H4 color="white" fontSize={15}>Tout Chanm</H4>
            </XStack>
            <Text color="#555" fontSize={11}>{filteredRooms.length} chanm</Text>
          </XStack>

          {/* Filte badges */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <XStack gap="$2">
              {[
                { key: 'all', label: 'Tout', color: '#888' },
                { key: 'disponib', label: 'Disponib', color: '#27ae60' },
                { key: 'okipe', label: 'Okipe', color: '#e94560' },
                { key: 'ekspire', label: 'Ekspire', color: '#e74c3c' },
                { key: 'antreti', label: 'Antreti', color: '#f39c12' },
                { key: 'bloke', label: 'Bloke', color: '#888' },
              ].map(f => (
                <TouchableOpacity key={f.key} onPress={() => setFilterStatus(f.key)}>
                  <YStack
                    backgroundColor={filterStatus === f.key ? f.color + '22' : 'transparent'}
                    borderColor={filterStatus === f.key ? f.color : '#333'}
                    borderWidth={1}
                    borderRadius="$2"
                    paddingHorizontal="$2"
                    paddingVertical={6}
                  >
                    <Text
                      color={filterStatus === f.key ? f.color : '#666'}
                      fontSize={11}
                      fontWeight={filterStatus === f.key ? '700' : '400'}
                    >
                      {f.label}
                    </Text>
                  </YStack>
                </TouchableOpacity>
              ))}
            </XStack>
          </ScrollView>
        </YStack>

        {/* ═══ GRID CHANM ═══ */}
        <FlatList
          data={filteredRooms}
          renderItem={renderRoomCard}
          keyExtractor={item => item.id}
          numColumns={3}
          scrollEnabled={false}
          contentContainerStyle={{ gap: 10 }}
          columnWrapperStyle={{ gap: 10 }}
        />

        <YStack height={20} />
      </YStack>
    </ScrollView>
  );
}
