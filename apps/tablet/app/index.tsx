// ============================================================
// APT Tablet - Ekran Seleksyon Tab (Table Select)
// oneTab: kliyan itilize tablèt dirèk (pa bezwen chwazi tab)
// manyTab: sèvè chwazi tab lib
// ============================================================

import React, { useState } from 'react';
import { FlatList, Dimensions, TouchableOpacity } from 'react-native';
import { YStack, XStack, Text, Button, ScrollView, Card, Input } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOrders } from '../src/contexts/OrderContext';
import { BUSINESS_NAME, businessConfig, TABLES } from '../src/data/mockData';

const { width } = Dimensions.get('window');
const CARD_SIZE = (width - 64) / 3;

export default function TableSelectScreen() {
  const router = useRouter();
  const { activeOrders, multiTab, startDraft, currentDraft, pendingDeliveryCount } = useOrders();
  const [waiterName, setWaiterName] = useState('');
  const [selectedTable, setSelectedTable] = useState<number | null>(null);

  // ═══ ONE TAB MODE ═══
  // An mòd oneTab, pa gen seleksyon tab — ale dirèk nan meni
  React.useEffect(() => {
    if (!multiTab) {
      startDraft(1, 'Kliyan');
      router.replace('/menu');
    }
  }, [multiTab]);

  const tablesWithOrders = activeOrders.reduce((acc, o) => {
    acc[o.tableNumber] = o;
    return acc;
  }, {} as Record<number, typeof activeOrders[0]>);

  const handleStartOrder = () => {
    if (!selectedTable) return;
    const name = waiterName.trim() || 'Sèvè';
    startDraft(selectedTable, name);
    router.push('/menu');
  };

  const handleGoToTracking = () => {
    router.push('/tracking');
  };

  const getTableStatusColor = (tableNum: number) => {
    const order = tablesWithOrders[tableNum];
    if (!order) return '#1a1a2e';
    if (order.status === 'partially_delivered' || order.status === 'validated') return '#f39c1222';
    if (order.status === 'fully_delivered') return '#27ae6022';
    if (order.status === 'sent') return '#3498db22';
    return '#1a1a2e';
  };

  const getTableBorderColor = (tableNum: number) => {
    if (selectedTable === tableNum) return '#e94560';
    const order = tablesWithOrders[tableNum];
    if (!order) return '#333';
    if (order.status === 'partially_delivered' || order.status === 'validated') return '#f39c1244';
    if (order.status === 'fully_delivered') return '#27ae6044';
    if (order.status === 'sent') return '#3498db44';
    return '#333';
  };

  const renderTable = ({ item: tableNum }: { item: number }) => {
    const order = tablesWithOrders[tableNum];
    const isSelected = selectedTable === tableNum;
    const hasOrder = !!order;

    return (
      <TouchableOpacity
        onPress={() => {
          if (hasOrder) {
            // Si tab gen kòmand, ale nan tracking
            router.push('/tracking');
          } else {
            setSelectedTable(tableNum);
          }
        }}
        activeOpacity={0.7}
      >
        <YStack
          width={CARD_SIZE}
          height={CARD_SIZE}
          backgroundColor={getTableStatusColor(tableNum)}
          borderRadius="$3"
          borderWidth={isSelected ? 2 : 1}
          borderColor={getTableBorderColor(tableNum)}
          alignItems="center"
          justifyContent="center"
          gap="$2"
          padding="$2"
        >
          <Ionicons name={hasOrder ? 'restaurant' : 'cafe-outline'} size={32} color={hasOrder ? '#e94560' : '#888'} />
          <Text color="white" fontSize={18} fontWeight="700">
            Tab {tableNum}
          </Text>

          {order && (
            <YStack
              backgroundColor={
                order.status === 'fully_delivered' ? '#27ae6033' :
                order.status === 'partially_delivered' ? '#f39c1233' :
                order.status === 'validated' ? '#3498db33' :
                '#e9456033'
              }
              paddingHorizontal="$2"
              paddingVertical={3}
              borderRadius="$2"
            >
              <Text
                fontSize={9}
                fontWeight="600"
                color={
                  order.status === 'fully_delivered' ? '#27ae60' :
                  order.status === 'partially_delivered' ? '#f39c12' :
                  order.status === 'validated' ? '#3498db' :
                  '#e94560'
                }
              >
                {order.status === 'fully_delivered' ? 'LIVRE' :
                 order.status === 'partially_delivered' ? 'AN KOU' :
                 order.status === 'validated' ? 'VALIDE' :
                 order.status === 'sent' ? 'VOYE' :
                 order.orderNumber}
              </Text>
            </YStack>
          )}

          {isSelected && !hasOrder && (
            <YStack
              backgroundColor="#e9456033"
              paddingHorizontal="$2"
              paddingVertical={3}
              borderRadius="$2"
            >
              <Text fontSize={9} fontWeight="600" color="#e94560">CHWAZI</Text>
            </YStack>
          )}
        </YStack>
      </TouchableOpacity>
    );
  };

  if (!multiTab) return null; // oneTab mode redirects

  return (
    <ScrollView backgroundColor="#0a0a1a" flex={1}>
      <YStack padding="$4" gap="$4" paddingBottom={100}>

        {/* ═══ HEADER ═══ */}
        <YStack alignItems="center" gap="$2" marginTop="$4">
          <Ionicons name="restaurant" size={36} color="#e94560" />
          <Text color="white" fontSize={24} fontWeight="700">{BUSINESS_NAME}</Text>
          <Text color="#888" fontSize={14}>Chwazi yon tab pou kòmanse kòmand</Text>
        </YStack>

        {/* ═══ STATS RAP ═══ */}
        <XStack gap="$2">
          <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#333" borderWidth={1}>
            <Text color="#888" fontSize={11}>Tab Aktif</Text>
            <Text color="#e94560" fontSize={22} fontWeight="700">{Object.keys(tablesWithOrders).length}</Text>
          </Card>
          <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#333" borderWidth={1}>
            <Text color="#888" fontSize={11}>Atik an Atant</Text>
            <Text color="#f39c12" fontSize={22} fontWeight="700">{pendingDeliveryCount}</Text>
          </Card>
          <TouchableOpacity onPress={handleGoToTracking} style={{ flex: 1 }}>
            <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#e9456044" borderWidth={1}>
              <Text color="#888" fontSize={11}>Suiv Kòmand</Text>
              <XStack alignItems="center" gap="$1">
                <Text color="#e94560" fontSize={22} fontWeight="700">{activeOrders.length}</Text>
                <Ionicons name="chevron-forward" size={16} color="#e94560" />
              </XStack>
            </Card>
          </TouchableOpacity>
        </XStack>

        {/* ═══ NON SÈVÈ ═══ */}
        <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#333" borderWidth={1}>
          <Text color="#888" fontSize={12} marginBottom="$2">Non Sèvè (opsyonèl)</Text>
          <Input
            value={waiterName}
            onChangeText={setWaiterName}
            placeholder="Mete non sèvè a..."
            backgroundColor="#0a0a1a"
            borderColor="#333"
            color="white"
            placeholderTextColor="#555"
            borderRadius="$2"
            fontSize={14}
          />
        </Card>

        {/* ═══ GRID TAB ═══ */}
        <YStack gap="$2">
          <XStack alignItems="center" gap="$2">
            <Ionicons name="grid-outline" size={18} color="#888" />
            <Text color="#888" fontSize={14} fontWeight="600">Chwazi Tab</Text>
          </XStack>

          <FlatList
            data={TABLES}
            renderItem={renderTable}
            keyExtractor={(item) => item.toString()}
            numColumns={3}
            scrollEnabled={false}
            contentContainerStyle={{ gap: 12 }}
            columnWrapperStyle={{ gap: 12 }}
          />
        </YStack>

        {/* ═══ LEJAND ═══ */}
        <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#333" borderWidth={1}>
          <Text color="#888" fontSize={11} marginBottom="$2" fontWeight="600">Lejand</Text>
          <XStack gap="$3" flexWrap="wrap">
            <XStack alignItems="center" gap="$1">
              <YStack width={10} height={10} borderRadius={5} backgroundColor="#333" />
              <Text color="#666" fontSize={10}>Disponib</Text>
            </XStack>
            <XStack alignItems="center" gap="$1">
              <YStack width={10} height={10} borderRadius={5} backgroundColor="#3498db" />
              <Text color="#666" fontSize={10}>Voye</Text>
            </XStack>
            <XStack alignItems="center" gap="$1">
              <YStack width={10} height={10} borderRadius={5} backgroundColor="#f39c12" />
              <Text color="#666" fontSize={10}>An kou</Text>
            </XStack>
            <XStack alignItems="center" gap="$1">
              <YStack width={10} height={10} borderRadius={5} backgroundColor="#27ae60" />
              <Text color="#666" fontSize={10}>Livre</Text>
            </XStack>
          </XStack>
        </Card>

      </YStack>

      {/* ═══ BOUTON KÒMANSE ═══ */}
      {selectedTable && !tablesWithOrders[selectedTable] && (
        <YStack
          position="absolute"
          bottom={0}
          left={0}
          right={0}
          backgroundColor="#1a1a2e"
          padding="$4"
          borderTopWidth={1}
          borderTopColor="#333"
        >
          <Button
            backgroundColor="#e94560"
            pressStyle={{ backgroundColor: '#d63851', scale: 0.98 }}
            height={52}
            borderRadius="$4"
            onPress={handleStartOrder}
          >
            <XStack alignItems="center" gap="$2">
              <Ionicons name="restaurant-outline" size={20} color="white" />
              <Text color="white" fontSize={16} fontWeight="700">
                Kòmanse Kòmand — Tab {selectedTable}
              </Text>
            </XStack>
          </Button>
        </YStack>
      )}
    </ScrollView>
  );
}
