// ============================================================
// APT Cashier - Report Screen (Rapò)
// Rapò kesye jou a: lajan nan kès, atik yo vann, detay
// ============================================================

import React, { useState, useMemo } from 'react';
import { ScrollView, Dimensions } from 'react-native';
import { YStack, XStack, Text, Card, H4, Button } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/contexts/AuthContext';
import { mockDailyStats } from '../../src/data/mockData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const BAR_MAX_WIDTH = SCREEN_WIDTH - 140;

export default function ReportScreen() {
  const { cashierName, businessName } = useAuth();
  const stats = mockDailyStats;
  const today = new Date().toLocaleDateString('fr-HT', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Calculate max hourly value for chart scaling
  const maxHourly = useMemo(() => {
    return Math.max(...stats.hourlySales.map((h) => h.amount), 1);
  }, [stats.hourlySales]);

  const maxTopProduct = useMemo(() => {
    return Math.max(...stats.topProducts.map((p) => p.qty), 1);
  }, [stats.topProducts]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0a0a1a' }}>
      <YStack padding="$4" gap="$4">

        {/* Header */}
        <YStack>
          <XStack alignItems="center" gap="$2">
            <Ionicons name="bar-chart" size={20} color="white" />
            <Text color="white" fontSize={22} fontWeight="bold">Rapò Jou a</Text>
          </XStack>
          <Text color="#888" fontSize={13} marginTop="$1">{today}</Text>
          <XStack alignItems="center" gap="$1" marginTop={4}>
            <Ionicons name="person" size={12} color="#e94560" />
            <Text color="#e94560" fontSize={12}>{cashierName || 'Kesye'} • {businessName}</Text>
          </XStack>
        </YStack>

        {/* Total Sales Card */}
        <Card
          backgroundColor="#1a1a2e"
          borderRadius="$4"
          padding="$4"
          borderWidth={2}
          borderColor="#e9456033"
        >
          <Text color="#888" fontSize={12}>Total Vant</Text>
          <Text color="#e94560" fontSize={36} fontWeight="bold" marginTop="$1">
            {stats.totalSales.toLocaleString()}
          </Text>
          <Text color="#666" fontSize={13}>HTG</Text>
          <XStack gap="$4" marginTop="$3">
            <YStack>
              <Text color="#888" fontSize={10}>Kòmand</Text>
              <Text color="white" fontSize={18} fontWeight="bold">{stats.totalOrders}</Text>
            </YStack>
            <YStack>
              <Text color="#888" fontSize={10}>Atik Vann</Text>
              <Text color="white" fontSize={18} fontWeight="bold">{stats.totalItems}</Text>
            </YStack>
            <YStack>
              <Text color="#888" fontSize={10}>Mwayèn/Kòmand</Text>
              <Text color="white" fontSize={18} fontWeight="bold">
                {stats.totalOrders > 0
                  ? Math.round(stats.totalSales / stats.totalOrders).toLocaleString()
                  : '0'}
              </Text>
            </YStack>
          </XStack>
        </Card>

        {/* Payment Breakdown */}
        <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$4" borderColor="#333" borderWidth={1}>
          <XStack alignItems="center" gap="$2" marginBottom="$3">
            <Ionicons name="wallet" size={18} color="#3498db" />
            <Text color="white" fontSize={15} fontWeight="bold">Metòd Peyman</Text>
          </XStack>

          <YStack gap="$3">
            {/* Cash */}
            <YStack>
              <XStack justifyContent="space-between" marginBottom={4}>
                <XStack alignItems="center" gap="$2">
                  <Ionicons name="cash-outline" size={16} color="#27ae60" />
                  <Text color="#ccc" fontSize={13}>Kach</Text>
                </XStack>
                <Text color="#27ae60" fontSize={14} fontWeight="bold">
                  {stats.cashTotal.toLocaleString()} HTG
                </Text>
              </XStack>
              <YStack height={6} backgroundColor="#222" borderRadius={3} overflow="hidden">
                <YStack
                  height={6}
                  backgroundColor="#27ae60"
                  borderRadius={3}
                  width={`${stats.totalSales > 0 ? (stats.cashTotal / stats.totalSales) * 100 : 0}%`}
                />
              </YStack>
            </YStack>

            {/* Card */}
            <YStack>
              <XStack justifyContent="space-between" marginBottom={4}>
                <XStack alignItems="center" gap="$2">
                  <Ionicons name="card-outline" size={16} color="#3498db" />
                  <Text color="#ccc" fontSize={13}>Kat</Text>
                </XStack>
                <Text color="#3498db" fontSize={14} fontWeight="bold">
                  {stats.cardTotal.toLocaleString()} HTG
                </Text>
              </XStack>
              <YStack height={6} backgroundColor="#222" borderRadius={3} overflow="hidden">
                <YStack
                  height={6}
                  backgroundColor="#3498db"
                  borderRadius={3}
                  width={`${stats.totalSales > 0 ? (stats.cardTotal / stats.totalSales) * 100 : 0}%`}
                />
              </YStack>
            </YStack>

            {/* Mobile Money */}
            <YStack>
              <XStack justifyContent="space-between" marginBottom={4}>
                <XStack alignItems="center" gap="$2">
                  <Ionicons name="phone-portrait-outline" size={16} color="#f39c12" />
                  <Text color="#ccc" fontSize={13}>Moncash</Text>
                </XStack>
                <Text color="#f39c12" fontSize={14} fontWeight="bold">
                  {stats.mobileTotal.toLocaleString()} HTG
                </Text>
              </XStack>
              <YStack height={6} backgroundColor="#222" borderRadius={3} overflow="hidden">
                <YStack
                  height={6}
                  backgroundColor="#f39c12"
                  borderRadius={3}
                  width={`${stats.totalSales > 0 ? (stats.mobileTotal / stats.totalSales) * 100 : 0}%`}
                />
              </YStack>
            </YStack>
          </YStack>
        </Card>

        {/* Hourly Sales Chart */}
        <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$4" borderColor="#333" borderWidth={1}>
          <XStack alignItems="center" gap="$2" marginBottom="$3">
            <Ionicons name="time" size={18} color="#f39c12" />
            <Text color="white" fontSize={15} fontWeight="bold">Vant pa Lè</Text>
          </XStack>

          <YStack gap="$2">
            {stats.hourlySales.map((hourData) => {
              const barWidth = (hourData.amount / maxHourly) * BAR_MAX_WIDTH;
              return (
                <XStack key={hourData.hour} alignItems="center" gap="$2">
                  <Text color="#888" fontSize={11} width={40} textAlign="right">
                    {hourData.hour}:00
                  </Text>
                  <YStack
                    height={16}
                    width={Math.max(barWidth, 2)}
                    backgroundColor={hourData.amount > maxHourly * 0.7 ? '#e94560' : '#3498db'}
                    borderRadius={3}
                  />
                  <Text color="#888" fontSize={10}>
                    {hourData.amount > 0 ? hourData.amount.toLocaleString() : ''}
                  </Text>
                </XStack>
              );
            })}
          </YStack>
        </Card>

        {/* Top Products */}
        <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$4" borderColor="#333" borderWidth={1}>
          <XStack alignItems="center" gap="$2" marginBottom="$3">
            <Ionicons name="trophy" size={18} color="#f1c40f" />
            <Text color="white" fontSize={15} fontWeight="bold">Top Pwodwi</Text>
          </XStack>

          <YStack gap="$2">
            {stats.topProducts.map((product, index) => {
              const barWidth = (product.qty / maxTopProduct) * BAR_MAX_WIDTH;
              const medalColors = ['#f1c40f', '#bdc3c7', '#cd7f32'];
              const medalIcons: Array<'trophy' | 'medal' | 'ribbon'> = ['trophy', 'medal', 'ribbon'];
              return (
                <YStack key={product.name} gap={4}>
                  <XStack alignItems="center" justifyContent="space-between">
                    <XStack alignItems="center" gap="$2">
                      {index < 3 ? (
                        <Ionicons name={medalIcons[index]} size={16} color={medalColors[index]} />
                      ) : (
                        <Text fontSize={14} color="#888">{index + 1}.</Text>
                      )}
                      <Text color="white" fontSize={13} fontWeight="500">
                        {product.name}
                      </Text>
                    </XStack>
                    <XStack alignItems="center" gap="$2">
                      <Text color="#888" fontSize={12}>{product.qty} vann</Text>
                      <Text color="#e94560" fontSize={12} fontWeight="bold">
                        {product.revenue.toLocaleString()} HTG
                      </Text>
                    </XStack>
                  </XStack>
                  <YStack height={4} backgroundColor="#222" borderRadius={2} overflow="hidden">
                    <YStack
                      height={4}
                      backgroundColor={index === 0 ? '#f1c40f' : index === 1 ? '#bdc3c7' : '#cd7f32'}
                      borderRadius={2}
                      width={Math.max(barWidth, 4)}
                    />
                  </YStack>
                </YStack>
              );
            })}
          </YStack>
        </Card>

        {/* Register Summary */}
        <Card backgroundColor="#27ae6022" borderRadius="$3" padding="$4" borderColor="#27ae6044" borderWidth={1}>
          <XStack alignItems="center" gap="$2" marginBottom="$2">
            <Ionicons name="lock-closed" size={18} color="#27ae60" />
            <Text color="#27ae60" fontSize={15} fontWeight="bold">Rezime Kès</Text>
          </XStack>
          <Text color="#ccc" fontSize={13}>
            Lajan nan kès la jodi a:
          </Text>
          <Text color="#27ae60" fontSize={28} fontWeight="bold" marginTop="$1">
            {stats.totalSales.toLocaleString()} HTG
          </Text>
          <Text color="#888" fontSize={11} marginTop="$1">
            Done sa yo ap sove otomatikman a 10pm ak 9am
          </Text>
        </Card>

        <YStack height={20} />
      </YStack>
    </ScrollView>
  );
}
