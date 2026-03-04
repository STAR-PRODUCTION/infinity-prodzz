// ============================================================
// APT Admin - Business Dashboard Tab
// Tablo vant jounen an: sesyon, graph, top pwodui/kliyan
// ============================================================

import React, { useState } from 'react';
import { ScrollView, Modal, FlatList } from 'react-native';
import { YStack, XStack, Text, Card, H4, Button } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { SimpleBarChart } from '../SimpleBarChart';
import { StatCard } from '../StatCard';
import { SHIFT_TYPE_LABELS } from '@apt/config';
import type { BusinessStats, TopProduct, TopCustomer, SessionSale } from '@apt/types';

interface DashboardTabProps {
  businessId: string;
  stats: BusinessStats;
}

type DetailView = 'none' | 'products' | 'customers' | 'session';

export function DashboardTab({ businessId, stats }: DashboardTabProps) {
  const [detailView, setDetailView] = useState<DetailView>('none');
  const [selectedSession, setSelectedSession] = useState<SessionSale | null>(null);

  const formatHTG = (v: number) => `${(v / 1000).toFixed(0)}k`;

  return (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
      <YStack padding="$3" gap="$3">

        {/* Summary Stats */}
        <XStack flexWrap="wrap" gap="$2">
          <YStack flex={1} minWidth={150}>
            <StatCard
              title="Vant Jodi a"
              value={`${stats.totalRevenue.toLocaleString()} HTG`}
              icon="cash"
              color="#27ae60"
            />
          </YStack>
          <YStack flex={1} minWidth={150}>
            <StatCard
              title="Kòmand"
              value={String(stats.totalOrders)}
              icon="receipt"
              color="#3498db"
            />
          </YStack>
          <YStack flex={1} minWidth={150}>
            <StatCard
              title="Resi Enprime"
              value={String(stats.receiptsPrinted)}
              icon="print"
              color="#9b59b6"
            />
          </YStack>
          <YStack flex={1} minWidth={150}>
            <StatCard
              title="Pwofi Nèt"
              value={`${stats.netProfit.toLocaleString()} HTG`}
              icon="trending-up"
              color="#e94560"
            />
          </YStack>
        </XStack>

        {/* Session Sales */}
        <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#333">
          <XStack justifyContent="space-between" alignItems="center" marginBottom="$3">
            <H4 color="white" fontSize={16}>Vant pa Sesyon</H4>
          </XStack>
          <YStack gap="$2">
            {stats.sessionSales.map((session) => (
              <Button
                key={session.sessionId}
                backgroundColor="#0f0f20"
                borderColor="#333"
                borderWidth={1}
                borderRadius="$3"
                padding="$3"
                onPress={() => { setSelectedSession(session); setDetailView('session'); }}
                pressStyle={{ backgroundColor: '#1a1a3e' }}
              >
                <XStack justifyContent="space-between" alignItems="center" width="100%">
                  <XStack alignItems="center" gap="$2">
                    <YStack
                      width={32}
                      height={32}
                      borderRadius={8}
                      backgroundColor={session.shiftType === 'morning' ? '#f39c1233' : session.shiftType === 'afternoon' ? '#3498db33' : '#9b59b633'}
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Ionicons
                        name={session.shiftType === 'morning' ? 'sunny' : session.shiftType === 'afternoon' ? 'partly-sunny' : 'moon'}
                        size={16}
                        color={session.shiftType === 'morning' ? '#f39c12' : session.shiftType === 'afternoon' ? '#3498db' : '#9b59b6'}
                      />
                    </YStack>
                    <YStack>
                      <Text color="white" fontSize={13} fontWeight="600">
                        {SHIFT_TYPE_LABELS[session.shiftType as keyof typeof SHIFT_TYPE_LABELS] || session.shiftType}
                      </Text>
                      <Text color="#888" fontSize={11}>{session.cashierName}</Text>
                    </YStack>
                  </XStack>
                  <YStack alignItems="flex-end">
                    <Text color="#27ae60" fontSize={14} fontWeight="bold">
                      {session.totalSales.toLocaleString()} HTG
                    </Text>
                    <Text color="#888" fontSize={11}>
                      {session.totalOrders} kòmand · {session.receiptsPrinted} resi
                    </Text>
                  </YStack>
                </XStack>
              </Button>
            ))}
          </YStack>
        </Card>

        {/* Hourly Sales Chart */}
        <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#333">
          <H4 color="white" fontSize={16} marginBottom="$3">Vant pa Lè</H4>
          <SimpleBarChart
            data={stats.hourlySales.map((h) => ({ label: h.hour, value: h.amount }))}
            height={200}
            barColor="#e94560"
            formatValue={formatHTG}
          />
        </Card>

        {/* Top Products */}
        <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#333">
          <XStack justifyContent="space-between" alignItems="center" marginBottom="$3">
            <H4 color="white" fontSize={16}>Top Pwodui</H4>
            <Button
              size="$2"
              backgroundColor="transparent"
              onPress={() => setDetailView('products')}
              pressStyle={{ opacity: 0.7 }}
            >
              <Text color="#e94560" fontSize={12}>Wè tout →</Text>
            </Button>
          </XStack>
          {stats.topProducts.slice(0, 5).map((product, i) => (
            <XStack
              key={i}
              justifyContent="space-between"
              alignItems="center"
              paddingVertical="$2"
              borderBottomWidth={i < 4 ? 1 : 0}
              borderBottomColor="#222"
            >
              <XStack alignItems="center" gap="$2">
                <YStack
                  width={24}
                  height={24}
                  borderRadius={12}
                  backgroundColor={i < 3 ? '#f39c1233' : '#33333366'}
                  alignItems="center"
                  justifyContent="center"
                >
                  <Text fontSize={11} color={i < 3 ? '#f39c12' : '#888'} fontWeight="bold">
                    {i + 1}
                  </Text>
                </YStack>
                <Text color="white" fontSize={13}>{product.name}</Text>
              </XStack>
              <XStack gap="$3">
                <Text color="#888" fontSize={12}>{product.quantity} vann</Text>
                <Text color="#27ae60" fontSize={12} fontWeight="600">
                  {product.revenue.toLocaleString()} HTG
                </Text>
              </XStack>
            </XStack>
          ))}
        </Card>

        {/* Top Customers */}
        <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#333">
          <XStack justifyContent="space-between" alignItems="center" marginBottom="$3">
            <H4 color="white" fontSize={16}>Meyè Kliyan</H4>
            <Button
              size="$2"
              backgroundColor="transparent"
              onPress={() => setDetailView('customers')}
              pressStyle={{ opacity: 0.7 }}
            >
              <Text color="#e94560" fontSize={12}>Wè tout →</Text>
            </Button>
          </XStack>
          {stats.topCustomers.map((customer, i) => (
            <XStack
              key={i}
              justifyContent="space-between"
              alignItems="center"
              paddingVertical="$2"
              borderBottomWidth={i < stats.topCustomers.length - 1 ? 1 : 0}
              borderBottomColor="#222"
            >
              <XStack alignItems="center" gap="$2">
                <YStack
                  width={32}
                  height={32}
                  borderRadius={16}
                  backgroundColor="#e9456022"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Text fontSize={12} color="#e94560" fontWeight="bold">
                    {customer.name.charAt(0)}
                  </Text>
                </YStack>
                <YStack>
                  <Text color="white" fontSize={13}>{customer.name}</Text>
                  <Text color="#888" fontSize={11}>{customer.orderCount} kòmand</Text>
                </YStack>
              </XStack>
              <Text color="#27ae60" fontSize={13} fontWeight="bold">
                {customer.totalSpent.toLocaleString()} HTG
              </Text>
            </XStack>
          ))}
        </Card>

        <YStack height={40} />
      </YStack>

      {/* Detail Modal */}
      <Modal
        visible={detailView !== 'none'}
        animationType="slide"
        transparent
        onRequestClose={() => setDetailView('none')}
      >
        <YStack flex={1} backgroundColor="rgba(0,0,0,0.85)" paddingTop="$8">
          <YStack flex={1} backgroundColor="#0a0a1a" borderTopLeftRadius={20} borderTopRightRadius={20} padding="$4">
            <XStack justifyContent="space-between" alignItems="center" marginBottom="$4">
              <H4 color="white" fontSize={18}>
                {detailView === 'products' ? 'Rapò Pwodui Detaye' :
                 detailView === 'customers' ? 'Rapò Kliyan Detaye' :
                 detailView === 'session' ? 'Detay Sesyon' : ''}
              </H4>
              <Button
                size="$3"
                circular
                backgroundColor="#333"
                onPress={() => { setDetailView('none'); setSelectedSession(null); }}
              >
                <Ionicons name="close" size={20} color="white" />
              </Button>
            </XStack>

            {detailView === 'products' && (
              <FlatList
                data={stats.topProducts}
                keyExtractor={(_, i) => String(i)}
                renderItem={({ item, index }) => (
                  <XStack
                    justifyContent="space-between"
                    alignItems="center"
                    paddingVertical="$3"
                    paddingHorizontal="$2"
                    borderBottomWidth={1}
                    borderBottomColor="#222"
                    backgroundColor={index % 2 === 0 ? '#0f0f20' : 'transparent'}
                    borderRadius="$2"
                  >
                    <XStack alignItems="center" gap="$2" flex={1}>
                      <Text color="#f39c12" fontWeight="bold" fontSize={14} width={24}>#{index + 1}</Text>
                      <Text color="white" fontSize={14}>{item.name}</Text>
                    </XStack>
                    <XStack gap="$4">
                      <YStack alignItems="center">
                        <Text color="#888" fontSize={10}>Kantite</Text>
                        <Text color="white" fontSize={14} fontWeight="600">{item.quantity}</Text>
                      </YStack>
                      <YStack alignItems="center">
                        <Text color="#888" fontSize={10}>Revni</Text>
                        <Text color="#27ae60" fontSize={14} fontWeight="600">{item.revenue.toLocaleString()}</Text>
                      </YStack>
                    </XStack>
                  </XStack>
                )}
              />
            )}

            {detailView === 'customers' && (
              <FlatList
                data={stats.topCustomers}
                keyExtractor={(_, i) => String(i)}
                renderItem={({ item, index }) => (
                  <XStack
                    justifyContent="space-between"
                    alignItems="center"
                    paddingVertical="$3"
                    paddingHorizontal="$2"
                    borderBottomWidth={1}
                    borderBottomColor="#222"
                    backgroundColor={index % 2 === 0 ? '#0f0f20' : 'transparent'}
                    borderRadius="$2"
                  >
                    <XStack alignItems="center" gap="$3" flex={1}>
                      <YStack
                        width={36}
                        height={36}
                        borderRadius={18}
                        backgroundColor="#e9456022"
                        alignItems="center"
                        justifyContent="center"
                      >
                        <Text fontSize={14} color="#e94560" fontWeight="bold">{item.name.charAt(0)}</Text>
                      </YStack>
                      <YStack>
                        <Text color="white" fontSize={14}>{item.name}</Text>
                        <Text color="#888" fontSize={11}>{item.orderCount} kòmand</Text>
                      </YStack>
                    </XStack>
                    <Text color="#27ae60" fontSize={15} fontWeight="bold">{item.totalSpent.toLocaleString()} HTG</Text>
                  </XStack>
                )}
              />
            )}

            {detailView === 'session' && selectedSession && (
              <YStack gap="$3">
                <Card backgroundColor="#1a1a2e" padding="$4" borderRadius="$3" borderColor="#333" borderWidth={1}>
                  <XStack justifyContent="space-between" marginBottom="$2">
                    <Text color="#888">Sesyon</Text>
                    <Text color="white" fontWeight="600">
                      {SHIFT_TYPE_LABELS[selectedSession.shiftType as keyof typeof SHIFT_TYPE_LABELS] || selectedSession.shiftType}
                    </Text>
                  </XStack>
                  <XStack justifyContent="space-between" marginBottom="$2">
                    <Text color="#888">Kesye</Text>
                    <Text color="white">{selectedSession.cashierName}</Text>
                  </XStack>
                  <XStack justifyContent="space-between" marginBottom="$2">
                    <Text color="#888">Total Vant</Text>
                    <Text color="#27ae60" fontWeight="bold">{selectedSession.totalSales.toLocaleString()} HTG</Text>
                  </XStack>
                  <XStack justifyContent="space-between" marginBottom="$2">
                    <Text color="#888">Kòmand</Text>
                    <Text color="white">{selectedSession.totalOrders}</Text>
                  </XStack>
                  <XStack justifyContent="space-between" marginBottom="$2">
                    <Text color="#888">Resi Enprime</Text>
                    <Text color="white">{selectedSession.receiptsPrinted}</Text>
                  </XStack>
                  <XStack justifyContent="space-between" marginBottom="$2">
                    <Text color="#888">Kòmanse</Text>
                    <Text color="white">{selectedSession.startTime.toLocaleTimeString('fr-HT', { hour: '2-digit', minute: '2-digit' })}</Text>
                  </XStack>
                  {selectedSession.endTime && (
                    <XStack justifyContent="space-between">
                      <Text color="#888">Fini</Text>
                      <Text color="white">{selectedSession.endTime.toLocaleTimeString('fr-HT', { hour: '2-digit', minute: '2-digit' })}</Text>
                    </XStack>
                  )}
                </Card>
              </YStack>
            )}
          </YStack>
        </YStack>
      </Modal>
    </ScrollView>
  );
}
