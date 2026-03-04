// ============================================================
// APT Hotel - Profile Screen (Profil Kasyè)
// ============================================================

import React from 'react';
import { TouchableOpacity, Alert } from 'react-native';
import { YStack, XStack, Text, Card, ScrollView, Button } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { useHotel } from '../../src/contexts/HotelContext';
import { HOTEL_CONFIG, formatHTG } from '../../src/data/mockData';

export default function ProfileScreen() {
  const { stats, completedReservations, rooms, cashierName } = useHotel();

  const todayRevenue = completedReservations
    .filter(r => {
      const co = new Date(r.actualCheckOutTime || 0);
      const now = new Date();
      return co.toDateString() === now.toDateString();
    })
    .reduce((sum, r) => sum + r.grandTotal, 0);

  const todayCheckouts = completedReservations.filter(r => {
    const co = new Date(r.actualCheckOutTime || 0);
    const now = new Date();
    return co.toDateString() === now.toDateString();
  }).length;

  const occupancyRate = rooms.length > 0
    ? Math.round((stats.occupiedRooms / rooms.length) * 100)
    : 0;

  return (
    <YStack flex={1} backgroundColor="#0a0a1a">
      {/* ═══ HEADER ═══ */}
      <YStack
        backgroundColor="#1a1a2e"
        paddingHorizontal="$4"
        paddingTop="$4"
        paddingBottom="$4"
        borderBottomWidth={1}
        borderBottomColor="#333"
        alignItems="center"
      >
        <YStack
          width={80}
          height={80}
          borderRadius={40}
          backgroundColor="#e9456022"
          borderWidth={2}
          borderColor="#e94560"
          alignItems="center"
          justifyContent="center"
          marginBottom="$3"
        >
          <Ionicons name="person" size={36} color="#e94560" />
        </YStack>
        <Text color="white" fontSize={22} fontWeight="bold">{cashierName}</Text>
        <Text color="#888" fontSize={12}>Resepsyonis / Kasyè</Text>
        <YStack backgroundColor="#e9456022" paddingHorizontal="$2" paddingVertical={2} borderRadius={8} marginTop="$1">
          <Text color="#e94560" fontSize={10} fontWeight="600">{HOTEL_CONFIG.name}</Text>
        </YStack>
      </YStack>

      <ScrollView flex={1} contentContainerStyle={{ padding: 16, paddingBottom: 80 }}>
        {/* ═══ SHIFT STATS ═══ */}
        <XStack alignItems="center" gap="$1" marginBottom="$2">
          <Ionicons name="bar-chart-outline" size={14} color="#888" />
          <Text color="#888" fontSize={12} fontWeight="600">Rezime Jounen</Text>
        </XStack>
        <XStack gap="$2" marginBottom="$4">
          <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderWidth={1} borderColor="#333" alignItems="center">
            <Text color="#e94560" fontSize={22} fontWeight="800">{formatHTG(todayRevenue)}</Text>
            <Text color="#888" fontSize={10}>Revni jodi a</Text>
          </Card>
          <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderWidth={1} borderColor="#333" alignItems="center">
            <Text color="#3498db" fontSize={22} fontWeight="800">{todayCheckouts}</Text>
            <Text color="#888" fontSize={10}>Check-out</Text>
          </Card>
        </XStack>

        {/* ═══ HOTEL OVERVIEW ═══ */}
        <XStack alignItems="center" gap="$1" marginBottom="$2">
          <Ionicons name="business-outline" size={14} color="#888" />
          <Text color="#888" fontSize={12} fontWeight="600">Eta Otèl</Text>
        </XStack>
        <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#333" marginBottom="$4">
          <YStack gap="$3">
            <XStack justifyContent="space-between">
              <Text color="#888" fontSize={12}>Total chanm</Text>
              <Text color="white" fontSize={14} fontWeight="600">{rooms.length}</Text>
            </XStack>
            <XStack justifyContent="space-between">
              <Text color="#888" fontSize={12}>Disponib</Text>
              <Text color="#27ae60" fontSize={14} fontWeight="600">{stats.availableRooms}</Text>
            </XStack>
            <XStack justifyContent="space-between">
              <Text color="#888" fontSize={12}>Okipe</Text>
              <Text color="#3498db" fontSize={14} fontWeight="600">{stats.occupiedRooms}</Text>
            </XStack>
            <XStack justifyContent="space-between">
              <Text color="#888" fontSize={12}>Ekspire (kout dire)</Text>
              <Text color="#e94560" fontSize={14} fontWeight="600">{rooms.filter(r => r.status === 'ekspire').length}</Text>
            </XStack>
            <XStack justifyContent="space-between">
              <Text color="#888" fontSize={12}>Antreti</Text>
              <Text color="#f39c12" fontSize={14} fontWeight="600">{stats.maintenanceRooms}</Text>
            </XStack>

            <YStack height={1} backgroundColor="#333" />

            {/* Occupancy bar */}
            <YStack>
              <XStack justifyContent="space-between" marginBottom={4}>
                <Text color="#888" fontSize={11}>To okipasyon</Text>
                <Text color="white" fontSize={12} fontWeight="700">{occupancyRate}%</Text>
              </XStack>
              <YStack height={6} backgroundColor="#0f0f23" borderRadius={3} overflow="hidden">
                <YStack
                  height={6}
                  borderRadius={3}
                  backgroundColor={occupancyRate > 80 ? '#e94560' : occupancyRate > 50 ? '#f39c12' : '#27ae60'}
                  width={`${occupancyRate}%` as any}
                />
              </YStack>
            </YStack>
          </YStack>
        </Card>

        {/* ═══ RECENT CHECKOUTS ═══ */}
        <XStack alignItems="center" gap="$1" marginBottom="$2">
          <Ionicons name="receipt-outline" size={14} color="#888" />
          <Text color="#888" fontSize={12} fontWeight="600">Dènye Check-out yo</Text>
        </XStack>
        {completedReservations.length === 0 ? (
          <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$4" borderWidth={1} borderColor="#333" alignItems="center">
            <Text color="#555" fontSize={12}>Pa gen check-out ankò</Text>
          </Card>
        ) : (
          <YStack gap="$2">
            {completedReservations.slice(-5).reverse().map(res => (
              <Card key={res.id} backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderWidth={1} borderColor="#333">
                <XStack justifyContent="space-between" alignItems="center">
                  <YStack flex={1}>
                    <XStack alignItems="center" gap="$2">
                      <Text color="white" fontSize={13} fontWeight="600">#{res.reservationNumber}</Text>
                      <YStack backgroundColor="#27ae6022" paddingHorizontal={6} paddingVertical={1} borderRadius={4}>
                        <Text color="#27ae60" fontSize={8}>KONPLETE</Text>
                      </YStack>
                    </XStack>
                    <Text color="#888" fontSize={10} marginTop={2}>
                      Chanm {rooms.find(r => r.id === res.roomId)?.roomNumber || '?'} •{' '}
                      {res.actualCheckOutTime ? new Date(res.actualCheckOutTime).toLocaleTimeString('fr-HT', { hour: '2-digit', minute: '2-digit' }) : ''}
                    </Text>
                  </YStack>
                  <YStack alignItems="flex-end">
                    <Text color="#e94560" fontSize={14} fontWeight="700">{formatHTG(res.grandTotal)}</Text>
                    <Text color="#888" fontSize={9}>
                      {res.paymentMethod === 'cash_htg' ? 'Cash HTG' :
                       res.paymentMethod === 'moncash' ? 'MonCash' :
                       res.paymentMethod === 'cash_usd' ? 'Cash USD' :
                       res.paymentMethod || '—'}
                    </Text>
                  </YStack>
                </XStack>
              </Card>
            ))}
          </YStack>
        )}

        {/* ═══ SETTINGS SECTION ═══ */}
        <XStack alignItems="center" gap="$1" marginTop="$4" marginBottom="$2">
          <Ionicons name="settings-outline" size={14} color="#888" />
          <Text color="#888" fontSize={12} fontWeight="600">Paramèt</Text>
        </XStack>
        <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#333">
          <YStack gap="$3">
            <XStack justifyContent="space-between">
              <Text color="#888" fontSize={12}>Otèl</Text>
              <Text color="white" fontSize={12}>{HOTEL_CONFIG.name}</Text>
            </XStack>
            <XStack justifyContent="space-between">
              <Text color="#888" fontSize={12}>Taks</Text>
              <Text color="white" fontSize={12}>{(HOTEL_CONFIG.taxRate * 100).toFixed(0)}%</Text>
            </XStack>
            <XStack justifyContent="space-between">
              <Text color="#888" fontSize={12}>To USD</Text>
              <Text color="white" fontSize={12}>1 USD = {HOTEL_CONFIG.usdRate} HTG</Text>
            </XStack>
            <XStack justifyContent="space-between">
              <Text color="#888" fontSize={12}>Avètisman CD</Text>
              <Text color="white" fontSize={12}>{HOTEL_CONFIG.cdWarningMinutes} minit avan</Text>
            </XStack>
            <XStack justifyContent="space-between">
              <Text color="#888" fontSize={12}>Rediksyon maks</Text>
              <Text color="white" fontSize={12}>{HOTEL_CONFIG.maxDiscount}%</Text>
            </XStack>
          </YStack>
        </Card>

        {/* ═══ DEKONEKTE ═══ */}
        <Button
          backgroundColor="#e7455022"
          borderColor="#e94560"
          borderWidth={1}
          pressStyle={{ opacity: 0.7 }}
          height={44}
          borderRadius="$3"
          marginTop="$4"
          onPress={() => Alert.alert('Dekonekte', 'Fonksyon sa a poko disponib nan vèsyon demo a.')}
        >
          <XStack alignItems="center" gap="$2">
            <Ionicons name="log-out-outline" size={18} color="#e94560" />
            <Text color="#e94560" fontSize={13} fontWeight="600">Dekonekte</Text>
          </XStack>
        </Button>
      </ScrollView>
    </YStack>
  );
}
