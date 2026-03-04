// ============================================================
// APT Cashier - Home Screen (Akèy)
// Bouton Nouvo Vant + Lis kòmand ki poko peye
// Done aktyalize chak minit an background
// ============================================================

import React, { useState, useEffect, useCallback } from 'react';
import { FlatList, Alert } from 'react-native';
import { YStack, XStack, Text, Button, Card, H4, ScrollView } from 'tamagui';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/contexts/AuthContext';
import { mockPendingOrders, mockDailyStats } from '../../src/data/mockData';
import type { PendingOrder } from '@apt/types';

const STATUS_COLORS: Record<string, string> = {
  pending: '#f39c12',
  preparing: '#3498db',
  ready: '#27ae60',
  paid: '#888',
};

const STATUS_LABELS: Record<string, string> = {
  pending: 'An Atant',
  preparing: 'Ap Prepare',
  ready: 'Prè',
  paid: 'Peye',
};

export default function HomeScreen() {
  const router = useRouter();
  const { cashierName, businessName, businessType } = useAuth();
  const [pendingOrders, setPendingOrders] = useState<PendingOrder[]>(mockPendingOrders);
  const [stats, setStats] = useState(mockDailyStats);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Background refresh chak 60 segonn
  useEffect(() => {
    const interval = setInterval(() => {
      // TODO: Fetch from Firestore
      setLastRefresh(new Date());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const handlePayOrder = (order: PendingOrder) => {
    // Kòmand resto yo dwe ale nan kizin avan
    const hasRestoItems = order.items.some((i) => i.target === 'restaurant');
    const allReady = order.items.every(
      (i) => i.target === 'bar' || i.kitchenStatus === 'ready'
    );

    if (hasRestoItems && !allReady) {
      Alert.alert(
        'Kizin poko fini',
        'Gen atik restoran ki poko prè. Ou pa ka trete resi sa a toujou.',
        [{ text: 'OK' }]
      );
      return;
    }

    Alert.alert(
      'Konfime Peyman',
      `Total: ${order.total.toLocaleString()} HTG\n\nKijan li peye?`,
      [
        {
          text: 'Kach',
          onPress: () => completeOrder(order, 'cash'),
        },
        {
          text: 'Kat',
          onPress: () => completeOrder(order, 'card'),
        },
        {
          text: 'Moncash',
          onPress: () => completeOrder(order, 'mobile_money'),
        },
        { text: 'Anile', style: 'cancel' },
      ]
    );
  };

  const completeOrder = (order: PendingOrder, paymentMethod: string) => {
    // TODO: Save to Firestore, print receipt
    setPendingOrders((prev) => prev.filter((o) => o.id !== order.id));
    Alert.alert('Siksè!', `Resi ${order.orderNumber} trete.\nTotal: ${order.total.toLocaleString()} HTG`);
  };

  const now = new Date();
  const timeStr = now.toLocaleTimeString('fr-HT', { hour: '2-digit', minute: '2-digit' });

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0a0a1a' }}>
      <YStack padding="$4" gap="$4">

        {/* Header */}
        <YStack>
          <XStack justifyContent="space-between" alignItems="center">
            <YStack>
              <Text color="white" fontSize={22} fontWeight="bold">
                Bonjou, {cashierName?.split(' ')[0] || 'Kesye'}
              </Text>
              <XStack alignItems="center" gap="$2" marginTop="$1">
                <Ionicons
                  name={businessType === 'bar' ? 'wine' : businessType === 'bar_resto' ? 'beer' : 'restaurant'}
                  size={14}
                  color="#e94560"
                />
                <Text color="#e94560" fontSize={13} fontWeight="600">{businessName}</Text>
              </XStack>
            </YStack>
            <YStack alignItems="flex-end">
              <Text color="#888" fontSize={11}>{timeStr}</Text>
              <Text color="#555" fontSize={10}>
                Dènye aktyalizasyon: {lastRefresh.toLocaleTimeString('fr-HT', { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </YStack>
          </XStack>
        </YStack>

        {/* Quick Stats */}
        <XStack gap="$2">
          <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#333" borderWidth={1}>
            <Text color="#888" fontSize={10}>Vant Jodi a</Text>
            <Text color="#27ae60" fontSize={18} fontWeight="bold">{stats.totalSales.toLocaleString()}</Text>
            <Text color="#555" fontSize={10}>HTG</Text>
          </Card>
          <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#333" borderWidth={1}>
            <Text color="#888" fontSize={10}>Kòmand</Text>
            <Text color="#3498db" fontSize={18} fontWeight="bold">{stats.totalOrders}</Text>
            <Text color="#555" fontSize={10}>total</Text>
          </Card>
          <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#333" borderWidth={1}>
            <Text color="#888" fontSize={10}>Atik</Text>
            <Text color="#f39c12" fontSize={18} fontWeight="bold">{stats.totalItems}</Text>
            <Text color="#555" fontSize={10}>vann</Text>
          </Card>
        </XStack>

        {/* NEW SALE BUTTON */}
        <Button
          backgroundColor="#e94560"
          height={70}
          borderRadius="$4"
          pressStyle={{ backgroundColor: '#d63851', scale: 0.98 }}
          onPress={() => router.push('/(main)/new-sale')}
          elevation={4}
        >
          <XStack alignItems="center" gap="$3">
            <YStack
              width={42}
              height={42}
              borderRadius={12}
              backgroundColor="rgba(255,255,255,0.2)"
              alignItems="center"
              justifyContent="center"
            >
              <Ionicons name="add-circle" size={24} color="white" />
            </YStack>
            <YStack>
              <Text color="white" fontSize={20} fontWeight="bold">Nouvo Vant</Text>
              <Text color="rgba(255,255,255,0.7)" fontSize={12}>Kòmanse yon nouvo tranzaksyon</Text>
            </YStack>
          </XStack>
        </Button>

        {/* PENDING ORDERS SECTION */}
        <YStack>
          <XStack justifyContent="space-between" alignItems="center" marginBottom="$3">
            <XStack alignItems="center" gap="$2">
              <Ionicons name="time" size={20} color="#f39c12" />
              <H4 color="white" fontSize={16}>Kòmand ki Poko Peye</H4>
            </XStack>
            <YStack
              backgroundColor="#f39c1222"
              paddingHorizontal="$2"
              paddingVertical={4}
              borderRadius="$2"
            >
              <Text color="#f39c12" fontSize={12} fontWeight="bold">{pendingOrders.length}</Text>
            </YStack>
          </XStack>

          {pendingOrders.length === 0 ? (
            <Card
              backgroundColor="#1a1a2e"
              borderRadius="$3"
              padding="$6"
              borderColor="#333"
              borderWidth={1}
              alignItems="center"
            >
              <Ionicons name="checkmark-circle-outline" size={40} color="#27ae60" />
              <Text color="#888" fontSize={14} marginTop="$2">
                Pa gen kòmand an atant
              </Text>
            </Card>
          ) : (
            <YStack gap="$2">
              {pendingOrders.map((order) => {
                const statusColor = STATUS_COLORS[order.status] || '#888';
                const statusLabel = STATUS_LABELS[order.status] || order.status;
                const hasRestoItems = order.items.some((i) => i.target === 'restaurant');
                const allReady = order.items.every(
                  (i) => i.target === 'bar' || i.kitchenStatus === 'ready'
                );
                const canProcess = !hasRestoItems || allReady;
                const time = new Date(order.createdAt).toLocaleTimeString('fr-HT', {
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <Card
                    key={order.id}
                    backgroundColor="#1a1a2e"
                    borderRadius="$3"
                    padding="$3"
                    borderWidth={1}
                    borderColor={canProcess && order.status === 'ready' ? '#27ae6044' : '#333'}
                  >
                    {/* Order Header */}
                    <XStack justifyContent="space-between" alignItems="center" marginBottom="$2">
                      <XStack alignItems="center" gap="$2">
                        <YStack
                          backgroundColor={statusColor + '22'}
                          paddingHorizontal="$2"
                          paddingVertical={3}
                          borderRadius="$2"
                        >
                          <Text color={statusColor} fontSize={11} fontWeight="bold">
                            {statusLabel}
                          </Text>
                        </YStack>
                        <Text color="white" fontSize={14} fontWeight="bold">
                          {order.orderNumber}
                        </Text>
                      </XStack>
                      <XStack alignItems="center" gap="$2">
                        {order.tabName && (
                          <YStack backgroundColor="#333" paddingHorizontal="$2" paddingVertical={2} borderRadius="$1">
                            <Text color="#aaa" fontSize={10}>{order.tabName}</Text>
                          </YStack>
                        )}
                        <Text color="#666" fontSize={11}>{time}</Text>
                      </XStack>
                    </XStack>

                    {/* Items */}
                    <YStack gap="$1" marginBottom="$2">
                      {order.items.map((item, idx) => (
                        <XStack key={idx} justifyContent="space-between" alignItems="center">
                          <XStack alignItems="center" gap="$2" flex={1}>
                            <YStack
                              width={6}
                              height={6}
                              borderRadius={3}
                              backgroundColor={item.target === 'restaurant' ? '#9b59b6' : '#3498db'}
                            />
                            <Text color="#ccc" fontSize={12} flex={1}>
                              {item.quantity}× {item.name}
                            </Text>
                            {item.target === 'restaurant' && item.kitchenStatus && (
                              <YStack
                                backgroundColor={
                                  item.kitchenStatus === 'ready'
                                    ? '#27ae6022'
                                    : item.kitchenStatus === 'preparing'
                                    ? '#3498db22'
                                    : '#f39c1222'
                                }
                                paddingHorizontal={6}
                                paddingVertical={1}
                                borderRadius="$1"
                              >
                                <Text
                                  color={
                                    item.kitchenStatus === 'ready'
                                      ? '#27ae60'
                                      : item.kitchenStatus === 'preparing'
                                      ? '#3498db'
                                      : '#f39c12'
                                  }
                                  fontSize={9}
                                  fontWeight="bold"
                                >
                                  {item.kitchenStatus === 'ready'
                                    ? 'PRÈ'
                                    : item.kitchenStatus === 'preparing'
                                    ? 'AP PREPARE'
                                    : 'AN ATANT'}
                                </Text>
                              </YStack>
                            )}
                          </XStack>
                          <Text color="#888" fontSize={12}>{item.total.toLocaleString()}</Text>
                        </XStack>
                      ))}
                    </YStack>

                    {/* Footer: Waiter + Total + Pay */}
                    <XStack
                      justifyContent="space-between"
                      alignItems="center"
                      borderTopWidth={1}
                      borderTopColor="#222"
                      paddingTop="$2"
                    >
                      <XStack alignItems="center" gap="$1">
                        <Ionicons name="person" size={12} color="#666" />
                        <Text color="#666" fontSize={11}>{order.waiterName || 'N/A'}</Text>
                      </XStack>
                      <XStack alignItems="center" gap="$3">
                        <Text color="white" fontSize={16} fontWeight="bold">
                          {order.total.toLocaleString()} HTG
                        </Text>
                        <Button
                          size="$3"
                          backgroundColor={canProcess ? '#27ae60' : '#33333366'}
                          borderRadius="$2"
                          onPress={() => handlePayOrder(order)}
                          disabled={!canProcess}
                          opacity={canProcess ? 1 : 0.5}
                          pressStyle={{ backgroundColor: '#219a52' }}
                          paddingHorizontal="$3"
                        >
                          <XStack alignItems="center" gap="$1">
                            <Ionicons name="cash" size={14} color="white" />
                            <Text color="white" fontSize={12} fontWeight="bold">Peye</Text>
                          </XStack>
                        </Button>
                      </XStack>
                    </XStack>
                  </Card>
                );
              })}
            </YStack>
          )}
        </YStack>

        <YStack height={20} />
      </YStack>
    </ScrollView>
  );
}
