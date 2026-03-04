// ============================================================
// APT Restaurant - Kitchen Display (Afichaj Kizin)
// Afiche kòmand ki antre, pèmèt kizinye mete ajou estati
// Kòd koulè: WOUJ (nouvo) → ORAN (ap prepare) → VÈT (prè)
// ============================================================

import React, { useState, useEffect, useMemo } from 'react';
import { FlatList, TouchableOpacity, Alert, Vibration } from 'react-native';
import { YStack, XStack, Text, Card, Button, H4 } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import {
  mockKitchenOrders,
  type KitchenOrder,
  type KitchenOrderItem,
} from '../src/data/mockData';

type FilterTab = 'all' | 'new' | 'in_progress' | 'completed';

const FILTER_TABS: { key: FilterTab; label: string; color: string }[] = [
  { key: 'all', label: 'Tout', color: '#ccc' },
  { key: 'new', label: 'Nouvo', color: '#e94560' },
  { key: 'in_progress', label: 'Ap Prepare', color: '#f39c12' },
  { key: 'completed', label: 'Fini', color: '#27ae60' },
];

const STATUS_CONFIG = {
  pending: { label: 'An Atant', color: '#e94560', bg: '#e9456022', icon: 'time' as const },
  preparing: { label: 'Ap Prepare', color: '#f39c12', bg: '#f39c1222', icon: 'flame' as const },
  ready: { label: 'Prè', color: '#27ae60', bg: '#27ae6022', icon: 'checkmark-circle' as const },
};

const ORDER_STATUS_CONFIG = {
  new: { label: 'NOUVO', color: '#e94560', bg: '#e9456022', borderColor: '#e9456044' },
  in_progress: { label: 'AN KOU', color: '#f39c12', bg: '#f39c1222', borderColor: '#f39c1244' },
  completed: { label: 'FINI', color: '#27ae60', bg: '#27ae6022', borderColor: '#27ae6044' },
};

export default function KitchenScreen() {
  const [orders, setOrders] = useState<KitchenOrder[]>(mockKitchenOrders);
  const [filter, setFilter] = useState<FilterTab>('all');
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Auto-refresh chak 30 segonn
  useEffect(() => {
    const interval = setInterval(() => {
      // TODO: Fetch from Firestore real-time listener
      setLastRefresh(new Date());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const filteredOrders = useMemo(() => {
    if (filter === 'all') return orders;
    return orders.filter((o) => o.status === filter);
  }, [orders, filter]);

  const orderCounts = useMemo(() => {
    return {
      all: orders.length,
      new: orders.filter((o) => o.status === 'new').length,
      in_progress: orders.filter((o) => o.status === 'in_progress').length,
      completed: orders.filter((o) => o.status === 'completed').length,
    };
  }, [orders]);

  // Update individual item status
  const updateItemStatus = (orderId: string, itemId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;

        const updatedItems = order.items.map((item) => {
          if (item.id !== itemId) return item;
          // Cycle: pending → preparing → ready
          const nextStatus: Record<string, KitchenOrderItem['status']> = {
            pending: 'preparing',
            preparing: 'ready',
            ready: 'ready',
          };
          return { ...item, status: nextStatus[item.status] };
        });

        // Auto-update order status based on items
        const allReady = updatedItems.every((i) => i.status === 'ready');
        const anyPreparing = updatedItems.some(
          (i) => i.status === 'preparing' || i.status === 'ready'
        );

        let newOrderStatus: KitchenOrder['status'] = order.status;
        if (allReady) {
          newOrderStatus = 'completed';
          Vibration.vibrate(200); // Vibra lè kòmand fini
        } else if (anyPreparing) {
          newOrderStatus = 'in_progress';
        }

        return { ...order, items: updatedItems, status: newOrderStatus };
      })
    );
  };

  // Mark entire order as completed
  const completeOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        return {
          ...order,
          status: 'completed' as const,
          items: order.items.map((i) => ({ ...i, status: 'ready' as const })),
        };
      })
    );
    Vibration.vibrate(200);
  };

  const getElapsedTime = (createdAt: string): string => {
    const diff = Math.floor((Date.now() - new Date(createdAt).getTime()) / 60000);
    if (diff < 1) return 'kounyela';
    if (diff < 60) return `${diff} min`;
    return `${Math.floor(diff / 60)}h ${diff % 60}min`;
  };

  return (
    <YStack flex={1} backgroundColor="#0a0a1a">
      {/* Header */}
      <YStack padding="$4" paddingTop="$6" backgroundColor="#1a1a2e">
        <XStack justifyContent="space-between" alignItems="center">
          <YStack>
            <XStack alignItems="center" gap="$2">
              <Ionicons name="restaurant" size={24} color="#e94560" />
              <Text color="white" fontSize={22} fontWeight="bold">
                APT Kizin
              </Text>
            </XStack>
            <Text color="#888" fontSize={12} marginTop={4}>
              Afichaj kòmand • {lastRefresh.toLocaleTimeString('fr-HT', { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </YStack>
          <YStack alignItems="flex-end">
            <YStack
              backgroundColor="#e9456033"
              paddingHorizontal="$3"
              paddingVertical="$1"
              borderRadius="$2"
            >
              <Text color="#e94560" fontSize={20} fontWeight="bold">
                {orderCounts.new + orderCounts.in_progress}
              </Text>
            </YStack>
            <Text color="#888" fontSize={10} marginTop={2}>aktif</Text>
          </YStack>
        </XStack>

        {/* Filter Tabs */}
        <XStack gap="$2" marginTop="$3">
          {FILTER_TABS.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setFilter(tab.key)}
              style={{ flex: 1 }}
            >
              <YStack
                backgroundColor={filter === tab.key ? tab.color + '22' : '#0a0a1a'}
                paddingVertical="$2"
                borderRadius="$2"
                alignItems="center"
                borderWidth={filter === tab.key ? 2 : 1}
                borderColor={filter === tab.key ? tab.color : '#333'}
              >
                <Text
                  color={filter === tab.key ? tab.color : '#888'}
                  fontSize={12}
                  fontWeight={filter === tab.key ? 'bold' : '400'}
                >
                  {tab.label}
                </Text>
                <Text color={tab.color} fontSize={10} fontWeight="bold">
                  {orderCounts[tab.key]}
                </Text>
              </YStack>
            </TouchableOpacity>
          ))}
        </XStack>
      </YStack>

      {/* Orders List */}
      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <YStack alignItems="center" padding="$6" gap="$2">
            <Ionicons name="checkmark-circle" size={40} color="#27ae60" />
            <Text color="#888" fontSize={16}>Pa gen kòmand {filter !== 'all' ? 'nan kategori sa a' : ''}</Text>
          </YStack>
        }
        renderItem={({ item: order }) => {
          const orderConfig = ORDER_STATUS_CONFIG[order.status];
          const elapsed = getElapsedTime(order.createdAt);
          const isUrgent = Date.now() - new Date(order.createdAt).getTime() > 15 * 60000;
          const allReady = order.items.every((i) => i.status === 'ready');

          return (
            <Card
              backgroundColor="#1a1a2e"
              borderRadius="$4"
              overflow="hidden"
              borderWidth={2}
              borderColor={isUrgent && order.status !== 'completed' ? '#e94560' : orderConfig.borderColor}
            >
              {/* Order Header */}
              <XStack
                backgroundColor={orderConfig.bg}
                padding="$3"
                justifyContent="space-between"
                alignItems="center"
              >
                <XStack alignItems="center" gap="$2">
                  <YStack
                    backgroundColor={orderConfig.color + '33'}
                    paddingHorizontal="$2"
                    paddingVertical={3}
                    borderRadius="$2"
                  >
                    <Text color={orderConfig.color} fontSize={12} fontWeight="bold">
                      {orderConfig.label}
                    </Text>
                  </YStack>
                  <Text color="white" fontSize={16} fontWeight="bold">
                    {order.orderNumber}
                  </Text>
                  {isUrgent && order.status !== 'completed' && (
                    <Ionicons name="flame" size={16} color="#e94560" />
                  )}
                </XStack>
                <XStack alignItems="center" gap="$3">
                  {order.tabName && (
                    <YStack backgroundColor="#333" paddingHorizontal="$2" paddingVertical={2} borderRadius="$1">
                      <Text color="#aaa" fontSize={11}>{order.tabName}</Text>
                    </YStack>
                  )}
                  <XStack alignItems="center" gap="$1">
                    <Ionicons name="time-outline" size={12} color={isUrgent ? '#e94560' : '#888'} />
                    <Text
                      color={isUrgent && order.status !== 'completed' ? '#e94560' : '#888'}
                      fontSize={11}
                      fontWeight={isUrgent ? 'bold' : '400'}
                    >
                      {elapsed}
                    </Text>
                  </XStack>
                </XStack>
              </XStack>

              {/* Items */}
              <YStack padding="$3" gap="$2">
                {order.items.map((item) => {
                  const itemConfig = STATUS_CONFIG[item.status];
                  return (
                    <TouchableOpacity
                      key={item.id}
                      onPress={() => {
                        if (item.status !== 'ready') {
                          updateItemStatus(order.id, item.id);
                        }
                      }}
                      activeOpacity={item.status === 'ready' ? 1 : 0.6}
                    >
                      <XStack
                        backgroundColor={itemConfig.bg}
                        padding="$2"
                        borderRadius="$2"
                        alignItems="center"
                        justifyContent="space-between"
                        borderWidth={1}
                        borderColor={itemConfig.color + '33'}
                      >
                        <XStack alignItems="center" gap="$2" flex={1}>
                          <Text fontSize={22}>{item.imageUrl}</Text>
                          <YStack flex={1}>
                            <Text color="white" fontSize={14} fontWeight="600">
                              {item.quantity}× {item.name}
                            </Text>
                            {item.notes ? (
                              <XStack alignItems="center" gap={4}>
                                <Ionicons name="chatbubble-outline" size={10} color="#f39c12" />
                                <Text color="#f39c12" fontSize={11} fontStyle="italic">
                                  {item.notes}
                                </Text>
                              </XStack>
                            ) : null}
                          </YStack>
                        </XStack>

                        <XStack alignItems="center" gap="$2">
                          <YStack
                            backgroundColor={itemConfig.color + '33'}
                            paddingHorizontal="$2"
                            paddingVertical={4}
                            borderRadius="$2"
                            flexDirection="row"
                            alignItems="center"
                            gap={4}
                          >
                            <Ionicons name={itemConfig.icon} size={12} color={itemConfig.color} />
                            <Text color={itemConfig.color} fontSize={10} fontWeight="bold">
                              {itemConfig.label}
                            </Text>
                          </YStack>
                          {item.status !== 'ready' && (
                            <Ionicons name="chevron-forward" size={14} color="#555" />
                          )}
                        </XStack>
                      </XStack>
                    </TouchableOpacity>
                  );
                })}
              </YStack>

              {/* Order Footer */}
              {order.status !== 'completed' && (
                <XStack
                  padding="$3"
                  borderTopWidth={1}
                  borderTopColor="#222"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <XStack alignItems="center" gap="$1">
                    <Ionicons
                      name={order.source === 'tablet' ? 'tablet-portrait' : 'cash'}
                      size={12}
                      color="#666"
                    />
                    <Text color="#666" fontSize={11}>
                      {order.source === 'tablet' ? 'Tablèt' : 'Kesye'}
                      {order.waiterName ? ` • ${order.waiterName}` : ''}
                    </Text>
                  </XStack>
                  <Button
                    size="$3"
                    backgroundColor={allReady ? '#27ae60' : '#333'}
                    borderRadius="$2"
                    onPress={() => completeOrder(order.id)}
                    paddingHorizontal="$3"
                    pressStyle={{ backgroundColor: allReady ? '#219a52' : '#444' }}
                  >
                    <XStack alignItems="center" gap="$1">
                      <Ionicons name="checkmark-done" size={14} color="white" />
                      <Text color="white" fontSize={12} fontWeight="bold">
                        {allReady ? 'Kòmand Fini' : 'Make Tout Prè'}
                      </Text>
                    </XStack>
                  </Button>
                </XStack>
              )}
            </Card>
          );
        }}
      />
    </YStack>
  );
}
