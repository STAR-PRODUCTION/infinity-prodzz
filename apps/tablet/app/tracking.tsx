// ============================================================
// APT Tablet - Ekran Suiv Kòmand (Order Tracking)
// Suiv chak kòmand ak chak atik an reyèl
// Kliyan ka wè estati patikèl: resevwa → prepare → prè → livre
// Rapèl livrezon pou atik ki prè men pa livre
// ============================================================

import React, { useState } from 'react';
import { FlatList, TouchableOpacity, Alert, Vibration } from 'react-native';
import { YStack, XStack, Text, Button, ScrollView, Card } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOrders } from '../src/contexts/OrderContext';
import {
  businessConfig,
  type TabletOrder,
  type TabletOrderItem,
  type TabletItemDeliveryStatus,
  type TabletOrderStatus,
} from '../src/data/mockData';

// ──────────────────────────────────────────────────
// ESTATI MAPPING
// ──────────────────────────────────────────────────

const ITEM_STATUS_CONFIG: Record<TabletItemDeliveryStatus, { label: string; color: string; ionicon: string; bg: string }> = {
  waiting_validation: { label: 'Ap tann kès',     color: '#888',    ionicon: 'hourglass-outline', bg: '#88888822' },
  validated:          { label: 'Valide',           color: '#3498db', ionicon: 'checkmark-circle', bg: '#3498db22' },
  sent_to_kitchen:    { label: 'Voye nan kizin',   color: '#e67e22', ionicon: 'flame-outline', bg: '#e67e2222' },
  preparing:          { label: 'Ap prepare',        color: '#f39c12', ionicon: 'restaurant', bg: '#f39c1222' },
  ready:              { label: 'Prè!',             color: '#27ae60', ionicon: 'notifications', bg: '#27ae6022' },
  delivered:          { label: 'Livre',            color: '#27ae60', ionicon: 'checkmark-done',  bg: '#27ae6022' },
  cancelled:          { label: 'Anile',            color: '#e74c3c', ionicon: 'close-circle',  bg: '#e74c3c22' },
};

const ORDER_STATUS_CONFIG: Record<TabletOrderStatus, { label: string; color: string; ionicon: string }> = {
  draft:               { label: 'Bouyon',                color: '#888',    ionicon: 'create-outline' },
  sent:                { label: 'Voye bay kès',          color: '#3498db', ionicon: 'paper-plane-outline' },
  validated:           { label: 'Kès valide',            color: '#3498db', ionicon: 'checkmark-circle' },
  partially_delivered: { label: 'An kou livrezon',       color: '#f39c12', ionicon: 'rocket-outline' },
  fully_delivered:     { label: 'Tout livre',            color: '#27ae60', ionicon: 'checkmark-done-circle' },
  paid:                { label: 'Peye',                  color: '#27ae60', ionicon: 'wallet-outline' },
  cancelled:           { label: 'Anile',                 color: '#e74c3c', ionicon: 'close-circle' },
};

// ──────────────────────────────────────────────────
// PROGRESS BAR POU ESTATI ATIK
// ──────────────────────────────────────────────────

const STATUS_STEPS_BAR: TabletItemDeliveryStatus[] = ['waiting_validation', 'validated', 'delivered'];
const STATUS_STEPS_RESTO: TabletItemDeliveryStatus[] = ['waiting_validation', 'sent_to_kitchen', 'preparing', 'ready', 'delivered'];

function getProgressPercent(status: TabletItemDeliveryStatus, target: 'bar' | 'restaurant'): number {
  if (status === 'cancelled') return 0;
  if (status === 'delivered') return 100;
  const steps = target === 'bar' ? STATUS_STEPS_BAR : STATUS_STEPS_RESTO;
  const idx = steps.indexOf(status);
  if (idx < 0) return 0;
  return Math.round((idx / (steps.length - 1)) * 100);
}

function timeAgo(date: Date): string {
  const mins = Math.floor((Date.now() - date.getTime()) / 60000);
  if (mins < 1) return 'kounye la';
  if (mins < 60) return `${mins} min`;
  const hrs = Math.floor(mins / 60);
  return `${hrs}h ${mins % 60}min`;
}

export default function TrackingScreen() {
  const router = useRouter();
  const {
    activeOrders, completedOrders, markItemDelivered, markOrderPaid,
    simulateKitchenUpdate, startDraft,
  } = useOrders();
  const [expandedOrder, setExpandedOrder] = useState<string | null>(
    activeOrders.length > 0 ? activeOrders[0].id : null
  );
  const [showCompleted, setShowCompleted] = useState(false);

  const handleMarkDelivered = (orderId: string, item: TabletOrderItem) => {
    Alert.alert(
      'Konfime Livrezon',
      `${item.name} livre bay kliyan?`,
      [
        { text: 'Non', style: 'cancel' },
        { text: 'Wi, livre', onPress: () => markItemDelivered(orderId, item.id) },
      ]
    );
  };

  const handleMarkPaid = (order: TabletOrder) => {
    Alert.alert(
      'Mak kòm Peye',
      `Kòmand ${order.orderNumber} peye?\n\nTotal: ${order.total.toLocaleString()} ${businessConfig.currency}`,
      [
        { text: 'Non', style: 'cancel' },
        { text: 'Wi, peye', onPress: () => markOrderPaid(order.id) },
      ]
    );
  };

  const handleNewOrder = () => {
    router.replace('/');
  };

  // ═══ RANN ATIK KÒMAND ═══
  const renderOrderItem = (item: TabletOrderItem, orderId: string) => {
    const statusConf = ITEM_STATUS_CONFIG[item.deliveryStatus];
    const progress = getProgressPercent(item.deliveryStatus, item.target);
    const canMarkDelivered = item.deliveryStatus === 'validated' || item.deliveryStatus === 'ready';

    return (
      <YStack
        key={item.id}
        backgroundColor="#0f0f23"
        borderRadius="$2"
        padding="$3"
        gap="$2"
        borderLeftWidth={3}
        borderLeftColor={statusConf.color}
      >
        <XStack justifyContent="space-between" alignItems="flex-start">
          <XStack gap="$2" flex={1} alignItems="center">
            <Text fontSize={22}>{item.imageUrl}</Text>
            <YStack flex={1}>
              <Text color="white" fontSize={13} fontWeight="600">{item.quantity}× {item.name}</Text>
              {item.notes ? (
                <XStack alignItems="center" gap={3}><Ionicons name="chatbubble-outline" size={10} color="#f39c12" /><Text color="#f39c12" fontSize={10}>{item.notes}</Text></XStack>
              ) : null}
            </YStack>
          </XStack>

          {/* Badge estati */}
          <YStack
            backgroundColor={statusConf.bg}
            paddingHorizontal="$2"
            paddingVertical={3}
            borderRadius="$2"
          >
            <XStack alignItems="center" gap={3}>
              <Ionicons name={statusConf.ionicon as any} size={10} color={statusConf.color} />
              <Text color={statusConf.color} fontSize={10} fontWeight="600">
                {statusConf.label}
              </Text>
            </XStack>
          </YStack>
        </XStack>

        {/* Bawo pwogrè */}
        {item.deliveryStatus !== 'cancelled' && item.deliveryStatus !== 'delivered' && (
          <YStack gap={4}>
            <YStack height={4} backgroundColor="#222" borderRadius={2} overflow="hidden">
              <YStack
                height={4}
                width={`${progress}%`}
                backgroundColor={statusConf.color}
                borderRadius={2}
              />
            </YStack>
            <XStack justifyContent="space-between">
                <XStack alignItems="center" gap={3}>
                  <Ionicons name={item.target === 'bar' ? 'wine-outline' : 'restaurant-outline'} size={10} color="#555" />
                  <Text color="#555" fontSize={9}>
                    {item.target === 'bar' ? 'Bar' : 'Restoran'}
                  </Text>
                </XStack>
              <Text color="#555" fontSize={9}>
                Maj: {timeAgo(item.deliveryStatusUpdatedAt)}
              </Text>
            </XStack>
          </YStack>
        )}

        {/* Estad lib: livre */}
        {item.deliveryStatus === 'delivered' && (
          <XStack alignItems="center" gap="$1">
            <Ionicons name="checkmark-circle" size={14} color="#27ae60" />
            <Text color="#27ae60" fontSize={10}>Livre {timeAgo(item.deliveryStatusUpdatedAt)}</Text>
          </XStack>
        )}

        {/* Bouton livre */}
        {canMarkDelivered && (
          <TouchableOpacity onPress={() => handleMarkDelivered(orderId, item)}>
            <XStack
              backgroundColor="#27ae6022"
              borderColor="#27ae6044"
              borderWidth={1}
              borderRadius="$2"
              paddingVertical="$1"
              paddingHorizontal="$2"
              alignItems="center"
              justifyContent="center"
              gap="$1"
            >
              <Ionicons name="checkmark-done" size={14} color="#27ae60" />
              <Text color="#27ae60" fontSize={11} fontWeight="600">Mak Livre</Text>
            </XStack>
          </TouchableOpacity>
        )}
      </YStack>
    );
  };

  // ═══ RANN KÒMAND ═══
  const renderOrder = ({ item: order }: { item: TabletOrder }) => {
    const isExpanded = expandedOrder === order.id;
    const statusConf = ORDER_STATUS_CONFIG[order.status];
    const deliveredCount = order.items.filter(i => i.deliveryStatus === 'delivered').length;
    const totalItems = order.items.length;
    const allDelivered = order.status === 'fully_delivered';

    return (
      <Card
        backgroundColor="#1a1a2e"
        borderRadius="$3"
        borderWidth={1}
        borderColor={isExpanded ? '#e9456044' : '#333'}
        overflow="hidden"
      >
        {/* Header kòmand */}
        <TouchableOpacity onPress={() => setExpandedOrder(isExpanded ? null : order.id)}>
          <YStack padding="$3" gap="$2">
            <XStack justifyContent="space-between" alignItems="center">
              <XStack alignItems="center" gap="$2">
                <Ionicons name={statusConf.ionicon as any} size={18} color={statusConf.color} />
                <YStack>
                  <Text color="white" fontSize={15} fontWeight="700">{order.orderNumber}</Text>
                  <Text color="#888" fontSize={11}>{order.tabName} • {order.waiterName}</Text>
                </YStack>
              </XStack>

              <YStack alignItems="flex-end" gap={4}>
                <YStack backgroundColor={statusConf.color + '22'} paddingHorizontal="$2" paddingVertical={3} borderRadius="$2">
                  <Text color={statusConf.color} fontSize={10} fontWeight="600">{statusConf.label}</Text>
                </YStack>
                <Text color="#e94560" fontSize={13} fontWeight="700">
                  {order.total.toLocaleString()} {businessConfig.currency}
                </Text>
              </YStack>
            </XStack>

            {/* Pwogrè jeneral */}
            <XStack alignItems="center" gap="$2">
              <YStack flex={1} height={4} backgroundColor="#222" borderRadius={2} overflow="hidden">
                <YStack
                  height={4}
                  width={`${Math.round((deliveredCount / totalItems) * 100)}%`}
                  backgroundColor={allDelivered ? '#27ae60' : '#f39c12'}
                  borderRadius={2}
                />
              </YStack>
              <Text color="#888" fontSize={10}>{deliveredCount}/{totalItems}</Text>
              <Ionicons name={isExpanded ? 'chevron-up' : 'chevron-down'} size={16} color="#888" />
            </XStack>
          </YStack>
        </TouchableOpacity>

        {/* Detay expanded */}
        {isExpanded && (
          <YStack padding="$3" paddingTop={0} gap="$2">
            <YStack height={1} backgroundColor="#333" marginBottom="$1" />

            {/* Enfòmasyon tan */}
            <XStack gap="$3">
              <XStack alignItems="center" gap="$1">
                <Ionicons name="time-outline" size={12} color="#888" />
                <Text color="#888" fontSize={10}>Kreye: {timeAgo(order.createdAt)}</Text>
              </XStack>
              {order.validatedAt && (
                <XStack alignItems="center" gap="$1">
                  <Ionicons name="checkmark-circle-outline" size={12} color="#3498db" />
                  <Text color="#3498db" fontSize={10}>Valide: {timeAgo(order.validatedAt)}</Text>
                </XStack>
              )}
            </XStack>

            {/* Lis atik */}
            <YStack gap="$2">
              {/* Seksyon bar */}
              {order.items.filter(i => i.target === 'bar').length > 0 && (
                <YStack gap="$1">
                  <XStack alignItems="center" gap="$1">
                    <YStack width={6} height={6} borderRadius={3} backgroundColor="#3498db" />
                    <Text color="#3498db" fontSize={11} fontWeight="600">Bar</Text>
                  </XStack>
                  {order.items.filter(i => i.target === 'bar').map(item => renderOrderItem(item, order.id))}
                </YStack>
              )}

              {/* Seksyon restoran */}
              {order.items.filter(i => i.target === 'restaurant').length > 0 && (
                <YStack gap="$1">
                  <XStack alignItems="center" gap="$1">
                    <YStack width={6} height={6} borderRadius={3} backgroundColor="#9b59b6" />
                    <Text color="#9b59b6" fontSize={11} fontWeight="600">Restoran (Kizin)</Text>
                  </XStack>
                  {order.items.filter(i => i.target === 'restaurant').map(item => renderOrderItem(item, order.id))}
                </YStack>
              )}
            </YStack>

            {/* Aksyon */}
            <XStack gap="$2" marginTop="$1">
              {allDelivered && order.status !== 'paid' && (
                <Button
                  flex={1}
                  backgroundColor="#27ae60"
                  pressStyle={{ backgroundColor: '#219a52', scale: 0.98 }}
                  borderRadius="$3"
                  height={40}
                  onPress={() => handleMarkPaid(order)}
                >
                  <XStack alignItems="center" gap="$1">
                    <Ionicons name="cash-outline" size={16} color="white" />
                    <Text color="white" fontSize={13} fontWeight="600">Mak Peye</Text>
                  </XStack>
                </Button>
              )}
            </XStack>
          </YStack>
        )}
      </Card>
    );
  };

  return (
    <YStack flex={1} backgroundColor="#0a0a1a">
      {/* ═══ HEADER ═══ */}
      <YStack backgroundColor="#1a1a2e" paddingTop="$6" paddingBottom="$3" paddingHorizontal="$4" borderBottomWidth={1} borderBottomColor="#333">
        <XStack justifyContent="space-between" alignItems="center">
          <TouchableOpacity onPress={() => router.replace('/')}>
            <XStack alignItems="center" gap="$1">
              <Ionicons name="arrow-back" size={22} color="#e94560" />
              <Text color="#e94560" fontSize={14}>Tab</Text>
            </XStack>
          </TouchableOpacity>

          <Text color="white" fontSize={18} fontWeight="700">Suiv Kòmand</Text>

          {/* Simile kizin pou demo */}
          <TouchableOpacity onPress={() => {
            simulateKitchenUpdate();
            Vibration.vibrate(100);
          }}>
            <XStack
              backgroundColor="#e67e2222"
              paddingHorizontal="$2"
              paddingVertical={4}
              borderRadius="$2"
              alignItems="center"
              gap={4}
            >
              <Ionicons name="restaurant" size={12} color="#e67e22" />
              <Text color="#e67e22" fontSize={10} fontWeight="600">Simile Kizin</Text>
            </XStack>
          </TouchableOpacity>
        </XStack>
      </YStack>

      {/* ═══ STATS ═══ */}
      <XStack padding="$3" paddingHorizontal="$4" gap="$2">
        <YStack flex={1} backgroundColor="#1a1a2e" borderRadius="$2" padding="$2" alignItems="center" borderColor="#333" borderWidth={1}>
          <Text color="#888" fontSize={9}>Aktif</Text>
          <Text color="#e94560" fontSize={20} fontWeight="700">{activeOrders.length}</Text>
        </YStack>
        <YStack flex={1} backgroundColor="#1a1a2e" borderRadius="$2" padding="$2" alignItems="center" borderColor="#333" borderWidth={1}>
          <Text color="#888" fontSize={9}>An Atant</Text>
          <Text color="#f39c12" fontSize={20} fontWeight="700">
            {activeOrders.reduce((c, o) => c + o.items.filter(i =>
              i.deliveryStatus !== 'delivered' && i.deliveryStatus !== 'cancelled'
            ).length, 0)}
          </Text>
        </YStack>
        <YStack flex={1} backgroundColor="#1a1a2e" borderRadius="$2" padding="$2" alignItems="center" borderColor="#333" borderWidth={1}>
          <Text color="#888" fontSize={9}>Livre</Text>
          <Text color="#27ae60" fontSize={20} fontWeight="700">
            {activeOrders.reduce((c, o) => c + o.items.filter(i => i.deliveryStatus === 'delivered').length, 0)}
          </Text>
        </YStack>
        <YStack flex={1} backgroundColor="#1a1a2e" borderRadius="$2" padding="$2" alignItems="center" borderColor="#333" borderWidth={1}>
          <Text color="#888" fontSize={9}>Fini</Text>
          <Text color="#888" fontSize={20} fontWeight="700">{completedOrders.length}</Text>
        </YStack>
      </XStack>

      {/* ═══ LIS KÒMAND AKTIF ═══ */}
      {activeOrders.length === 0 ? (
        <YStack flex={1} alignItems="center" justifyContent="center" gap="$4" padding="$4">
          <Ionicons name="clipboard-outline" size={50} color="#555" />
          <Text color="white" fontSize={18} fontWeight="700">Pa gen kòmand aktif</Text>
          <Text color="#888" fontSize={13} textAlign="center">
            Kòmanse yon nouvo kòmand pou wè li isit la
          </Text>
          <Button
            backgroundColor="#e94560"
            pressStyle={{ backgroundColor: '#d63851', scale: 0.98 }}
            borderRadius="$4"
            onPress={handleNewOrder}
            marginTop="$2"
          >
            <XStack alignItems="center" gap="$2">
              <Ionicons name="add-circle-outline" size={18} color="white" />
              <Text color="white" fontSize={14} fontWeight="600">Nouvo Kòmand</Text>
            </XStack>
          </Button>
        </YStack>
      ) : (
        <FlatList
          data={activeOrders}
          renderItem={renderOrder}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 80 }}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* ═══ KÒMAND FINI (toggle) ═══ */}
      {completedOrders.length > 0 && (
        <TouchableOpacity onPress={() => setShowCompleted(!showCompleted)}>
          <XStack
            backgroundColor="#1a1a2e"
            padding="$3"
            paddingHorizontal="$4"
            alignItems="center"
            justifyContent="center"
            gap="$2"
            borderTopWidth={1}
            borderTopColor="#333"
          >
            <Text color="#888" fontSize={12}>
              {showCompleted ? 'Kache' : 'Wè'} {completedOrders.length} kòmand fini
            </Text>
            <Ionicons name={showCompleted ? 'chevron-up' : 'chevron-down'} size={14} color="#888" />
          </XStack>
        </TouchableOpacity>
      )}

      {/* ═══ FLOATING: NOUVO KÒMAND ═══ */}
      {activeOrders.length > 0 && (
        <YStack
          position="absolute"
          bottom={completedOrders.length > 0 ? 48 : 0}
          left={0}
          right={0}
          backgroundColor="#1a1a2e"
          padding="$3"
          paddingHorizontal="$4"
          borderTopWidth={1}
          borderTopColor="#333"
        >
          <Button
            backgroundColor="#e94560"
            pressStyle={{ backgroundColor: '#d63851', scale: 0.98 }}
            borderRadius="$3"
            height={44}
            onPress={handleNewOrder}
          >
            <XStack alignItems="center" gap="$2">
              <Ionicons name="add-circle-outline" size={18} color="white" />
              <Text color="white" fontSize={14} fontWeight="600">Nouvo Kòmand</Text>
            </XStack>
          </Button>
        </YStack>
      )}
    </YStack>
  );
}
