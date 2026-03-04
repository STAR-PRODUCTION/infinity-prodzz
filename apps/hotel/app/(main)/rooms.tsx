// ============================================================
// APT Hotel - Rooms Screen (Lis Chanm)
// Tout chanm yo ak filte, rechèch
// ============================================================

import React, { useState, useMemo } from 'react';
import { FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { YStack, XStack, Text, Card, Input, ScrollView } from 'tamagui';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useHotel } from '../../src/contexts/HotelContext';
import {
  CATEGORY_CONFIG, ROOM_STATUS_CONFIG, STAY_TYPE_CONFIG,
  getTimeRemaining, formatHTG,
  type HotelRoomStatus, type RoomCategory,
} from '../../src/data/mockData';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

type FilterStatus = HotelRoomStatus | 'all';
type FilterCategory = RoomCategory | 'all';

export default function RoomsScreen() {
  const router = useRouter();
  const { rooms, getReservationForRoom, getGuestById, stats } = useHotel();

  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('all');
  const [filterFloor, setFilterFloor] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const floors = useMemo(() => [...new Set(rooms.map(r => r.floor))].sort(), [rooms]);

  const filteredRooms = useMemo(() => {
    let result = rooms;
    if (filterStatus !== 'all') result = result.filter(r => r.status === filterStatus);
    if (filterCategory !== 'all') result = result.filter(r => r.category === filterCategory);
    if (filterFloor !== 'all') result = result.filter(r => r.floor === filterFloor);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(r =>
        r.roomNumber.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
      );
    }
    return result.sort((a, b) => a.roomNumber.localeCompare(b.roomNumber));
  }, [rooms, filterStatus, filterCategory, filterFloor, searchQuery]);

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { all: rooms.length };
    rooms.forEach(r => { counts[r.status] = (counts[r.status] || 0) + 1; });
    return counts;
  }, [rooms]);

  const handleRoomPress = (roomId: string) => {
    const room = rooms.find(r => r.id === roomId);
    if (!room) return;
    if (room.status === 'disponib') {
      router.push({ pathname: '/(main)/checkin', params: { roomId } });
    } else {
      router.push({ pathname: '/(main)/room-detail', params: { roomId } });
    }
  };

  const renderRoom = ({ item: room }: { item: typeof rooms[0] }) => {
    const catConf = CATEGORY_CONFIG[room.category];
    const statusConf = ROOM_STATUS_CONFIG[room.status];
    const reservation = getReservationForRoom(room.id);
    const guest = reservation ? getGuestById(reservation.guestId) : null;
    const cd = reservation?.stayType === 'courte_duree' && reservation.expectedCheckOutTime
      ? getTimeRemaining(reservation.expectedCheckOutTime)
      : null;

    return (
      <TouchableOpacity onPress={() => handleRoomPress(room.id)} activeOpacity={0.7}>
        <Card
          width={CARD_WIDTH}
          backgroundColor="#1a1a2e"
          borderRadius="$3"
          padding="$3"
          borderWidth={2}
          borderColor={statusConf.color + (room.status === 'ekspire' ? '' : '55')}
          marginBottom="$3"
        >
          {/* Room number + status */}
          <XStack justifyContent="space-between" alignItems="center" marginBottom="$2">
            <Text color="white" fontSize={18} fontWeight="800">{room.roomNumber}</Text>
            <YStack
              backgroundColor={statusConf.color + '22'}
              paddingHorizontal={8}
              paddingVertical={2}
              borderRadius={6}
            >
              <Text color={statusConf.color} fontSize={8} fontWeight="700">{statusConf.label}</Text>
            </YStack>
          </XStack>

          {/* Category */}
          <XStack alignItems="center" gap={4} marginBottom="$1">
            <Ionicons name={catConf.ionicon as any} size={12} color={catConf.color} />
            <Text color={catConf.color} fontSize={10} fontWeight="600">{catConf.label}</Text>
          </XStack>

          {/* Amenities */}
          <XStack gap={4} marginBottom="$2" alignItems="center">
            {room.hasAC && <Ionicons name="snow" size={10} color="#3498db" />}
            {room.hasTV && <Ionicons name="tv-outline" size={10} color="#888" />}
            {room.hasWifi && <Ionicons name="wifi" size={10} color="#27ae60" />}
            {room.hasBathroom && <Ionicons name="water-outline" size={10} color="#888" />}
          </XStack>

          {/* Guest & stay info */}
          {guest && reservation ? (
            <YStack gap={2} marginTop="$1" paddingTop="$1" borderTopWidth={1} borderTopColor="#333">
              <Text color="#ccc" fontSize={10} fontWeight="600" numberOfLines={1}>
                {guest.firstName} {guest.lastName}
              </Text>
              <XStack alignItems="center" gap={3}>
                <Ionicons name={STAY_TYPE_CONFIG[reservation.stayType].ionicon as any} size={9} color="#888" />
                <Text color="#888" fontSize={9}>{STAY_TYPE_CONFIG[reservation.stayType].label}</Text>
              </XStack>
              {cd && (
                <XStack
                  backgroundColor={cd.isExpired ? '#e7455022' : '#27ae6022'}
                  borderRadius={4}
                  paddingHorizontal={4}
                  paddingVertical={1}
                  alignItems="center"
                  gap={2}
                  alignSelf="flex-start"
                  marginTop={2}
                >
                  <Ionicons name="timer-outline" size={10} color={cd.isExpired ? '#e94560' : '#27ae60'} />
                  <Text color={cd.isExpired ? '#e94560' : '#27ae60'} fontSize={10} fontWeight="700">
                    {cd.isExpired ? 'EKSPIRE' : `${cd.hours}:${String(cd.minutes).padStart(2, '0')}:${String(cd.seconds).padStart(2, '0')}`}
                  </Text>
                </XStack>
              )}
            </YStack>
          ) : room.status === 'antreti' ? (
            <YStack marginTop="$1" paddingTop="$1" borderTopWidth={1} borderTopColor="#333">
              <XStack alignItems="center" gap={3}>
                <Ionicons name="construct-outline" size={10} color="#f39c12" />
                <Text color="#f39c12" fontSize={10}>Antreti nesesè</Text>
              </XStack>
            </YStack>
          ) : room.status === 'bloke' ? (
            <YStack marginTop="$1" paddingTop="$1" borderTopWidth={1} borderTopColor="#333">
              <XStack alignItems="center" gap={3}>
                <Ionicons name="lock-closed" size={10} color="#e74c3c" />
                <Text color="#e74c3c" fontSize={10}>Chanm bloke</Text>
              </XStack>
            </YStack>
          ) : (
            <YStack marginTop="$1" paddingTop="$1" borderTopWidth={1} borderTopColor="#333">
              <XStack alignItems="center" gap={3}>
                <Ionicons name="checkmark-circle" size={10} color="#27ae60" />
                <Text color="#27ae60" fontSize={10}>Disponib</Text>
              </XStack>
              <Text color="#888" fontSize={9}>Maks {room.capacity} moun</Text>
            </YStack>
          )}
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <YStack flex={1} backgroundColor="#0a0a1a">
      {/* ═══ HEADER ═══ */}
      <YStack backgroundColor="#1a1a2e" paddingHorizontal="$4" paddingTop="$2" paddingBottom="$3" borderBottomWidth={1} borderBottomColor="#333">
        <XStack justifyContent="space-between" alignItems="center" marginBottom="$2">
          <YStack>
            <Text color="white" fontSize={20} fontWeight="700">Tout Chanm</Text>
            <Text color="#888" fontSize={12}>{rooms.length} chanm total</Text>
          </YStack>
          <XStack gap="$2">
            <YStack alignItems="center">
              <Text color="#27ae60" fontSize={16} fontWeight="700">{stats.availableRooms}</Text>
              <Text color="#888" fontSize={8}>Disponib</Text>
            </YStack>
            <YStack alignItems="center">
              <Text color="#3498db" fontSize={16} fontWeight="700">{stats.occupiedRooms}</Text>
              <Text color="#888" fontSize={8}>Okipe</Text>
            </YStack>
            <YStack alignItems="center">
              <Text color="#e94560" fontSize={16} fontWeight="700">{rooms.filter(r => r.status === 'ekspire').length}</Text>
              <Text color="#888" fontSize={8}>Ekspire</Text>
            </YStack>
          </XStack>
        </XStack>

        {/* Search */}
        <XStack backgroundColor="#0a0a1a" borderRadius="$2" borderWidth={1} borderColor="#333" alignItems="center" paddingHorizontal="$2">
          <Ionicons name="search" size={16} color="#555" />
          <Input
            flex={1}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Chèche chanm..."
            backgroundColor="transparent"
            borderWidth={0}
            color="white"
            placeholderTextColor="#555"
            fontSize={13}
          />
        </XStack>
      </YStack>

      {/* ═══ FILTÈR ═══ */}
      <YStack paddingHorizontal="$4" paddingTop="$3" gap="$2">
        {/* Filte stati */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <XStack gap="$1">
            <TouchableOpacity onPress={() => setFilterStatus('all')}>
              <YStack
                backgroundColor={filterStatus === 'all' ? '#88888822' : 'transparent'}
                borderColor={filterStatus === 'all' ? '#888' : '#333'}
                borderWidth={1}
                borderRadius="$2"
                paddingHorizontal="$2"
                paddingVertical={5}
              >
                <Text color={filterStatus === 'all' ? '#ccc' : '#666'} fontSize={10}>Tout ({statusCounts.all})</Text>
              </YStack>
            </TouchableOpacity>
            {(Object.entries(ROOM_STATUS_CONFIG) as [HotelRoomStatus, typeof ROOM_STATUS_CONFIG[HotelRoomStatus]][]).map(([key, conf]) => (
              <TouchableOpacity key={key} onPress={() => setFilterStatus(key)}>
                <YStack
                  backgroundColor={filterStatus === key ? conf.color + '22' : 'transparent'}
                  borderColor={filterStatus === key ? conf.color : '#333'}
                  borderWidth={1}
                  borderRadius="$2"
                  paddingHorizontal="$2"
                  paddingVertical={5}
                >
                  <XStack alignItems="center" gap={3}>
                    <Ionicons name={conf.ionicon as any} size={10} color={filterStatus === key ? conf.color : '#666'} />
                    <Text color={filterStatus === key ? conf.color : '#666'} fontSize={10}>
                      {conf.label} ({statusCounts[key] || 0})
                    </Text>
                  </XStack>
                </YStack>
              </TouchableOpacity>
            ))}
          </XStack>
        </ScrollView>

        {/* Filte kategori */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <XStack gap="$1">
            <TouchableOpacity onPress={() => setFilterCategory('all')}>
              <YStack
                backgroundColor={filterCategory === 'all' ? '#88888822' : 'transparent'}
                borderColor={filterCategory === 'all' ? '#888' : '#333'}
                borderWidth={1}
                borderRadius="$2"
                paddingHorizontal="$2"
                paddingVertical={5}
              >
                <Text color={filterCategory === 'all' ? '#ccc' : '#666'} fontSize={10}>Tout kategori</Text>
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
                  paddingVertical={5}
                >
                  <XStack alignItems="center" gap={3}>
                    <Ionicons name={conf.ionicon as any} size={10} color={filterCategory === key ? conf.color : '#666'} />
                    <Text color={filterCategory === key ? conf.color : '#666'} fontSize={10}>
                      {conf.label}
                    </Text>
                  </XStack>
                </YStack>
              </TouchableOpacity>
            ))}
          </XStack>
        </ScrollView>

        {/* Filte etaj */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <XStack gap="$1">
            <TouchableOpacity onPress={() => setFilterFloor('all')}>
              <YStack
                backgroundColor={filterFloor === 'all' ? '#88888822' : 'transparent'}
                borderColor={filterFloor === 'all' ? '#888' : '#333'}
                borderWidth={1}
                borderRadius="$2"
                paddingHorizontal="$2"
                paddingVertical={5}
              >
                <Text color={filterFloor === 'all' ? '#ccc' : '#666'} fontSize={10}>Tout etaj</Text>
              </YStack>
            </TouchableOpacity>
            {floors.map(f => (
              <TouchableOpacity key={f} onPress={() => setFilterFloor(f)}>
                <YStack
                  backgroundColor={filterFloor === f ? '#e9456022' : 'transparent'}
                  borderColor={filterFloor === f ? '#e94560' : '#333'}
                  borderWidth={1}
                  borderRadius="$2"
                  paddingHorizontal="$2"
                  paddingVertical={5}
                >
                  <Text color={filterFloor === f ? '#e94560' : '#666'} fontSize={10}>Etaj {f}</Text>
                </YStack>
              </TouchableOpacity>
            ))}
          </XStack>
        </ScrollView>
      </YStack>

      {/* ═══ LIS CHANM ═══ */}
      <FlatList
        data={filteredRooms}
        renderItem={renderRoom}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingTop: 12, paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <YStack alignItems="center" paddingVertical="$6" gap="$2">
            <Ionicons name="search" size={40} color="#555" />
            <Text color="#888" fontSize={14}>Pa gen chanm ki koresponn</Text>
          </YStack>
        }
      />
    </YStack>
  );
}
