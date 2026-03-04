// ============================================================
// APT Admin - Main Dashboard
// Tablo rezime tout biznis ak estatistik global
// ============================================================

import React from 'react';
import { ScrollView } from 'react-native';
import { YStack, XStack, Text, Button, H3 } from 'tamagui';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '@apt/utils';
import { useAuth } from '../../src/contexts/AuthContext';
import { StatCard, BusinessCard, SimpleBarChart } from '../../src/components';
import {
  mockBusinesses,
  mockBusinessStats,
  getGlobalSummary,
} from '../../src/data/mockData';

export default function DashboardScreen() {
  const router = useRouter();
  const { logout, userProfile } = useAuth();
  const summary = getGlobalSummary();

  const firstName = userProfile?.firstName || 'Admin';

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0a0a1a' }}>
      <YStack padding="$4" gap="$4">
        {/* Welcome header */}
        <XStack justifyContent="space-between" alignItems="center">
          <YStack>
            <Text color="#8888aa" fontSize={13}>Bonjou,</Text>
            <Text color="white" fontSize={22} fontWeight="bold">{firstName}</Text>
          </YStack>
          <Button
            size="$3"
            backgroundColor="#1a1a2e"
            borderColor="#333"
            borderWidth={1}
            borderRadius="$3"
            onPress={logout}
            pressStyle={{ backgroundColor: '#2a2a3e' }}
          >
            <Ionicons name="log-out-outline" size={18} color="#e94560" />
          </Button>
        </XStack>

        {/* Global Stats */}
        <XStack gap="$3" flexWrap="wrap">
          <StatCard
            title="Revni Total"
            value={formatCurrency(summary.totalRevenue)}
            icon="trending-up"
            color="#27ae60"
            subtitle="Jodi a"
          />
          <StatCard
            title="Depans"
            value={formatCurrency(summary.totalExpenses)}
            icon="trending-down"
            color="#e74c3c"
            subtitle="Jodi a"
          />
        </XStack>
        <XStack gap="$3" flexWrap="wrap">
          <StatCard
            title="Pwofi Nèt"
            value={formatCurrency(summary.netProfit)}
            icon="wallet"
            color="#3498db"
          />
          <StatCard
            title="Kòmand"
            value={String(summary.totalOrders)}
            icon="receipt"
            color="#f39c12"
          />
        </XStack>

        {/* Monthly Revenue Chart */}
        <YStack
          backgroundColor="#1a1a2e"
          borderRadius="$4"
          padding="$4"
          borderWidth={1}
          borderColor="#333"
        >
          <SimpleBarChart
            title="Revni Pa Mwa"
            data={summary.monthlyRevenue.map((m) => ({
              label: m.month,
              value: m.amount,
            }))}
            height={160}
            barColor="#e94560"
            formatValue={(v) => `${Math.round(v / 1000)}K`}
          />
        </YStack>

        {/* Business List Header */}
        <XStack justifyContent="space-between" alignItems="center" marginTop="$2">
          <H3 color="white">Biznis Mwen Yo</H3>
          <Button
            size="$3"
            backgroundColor="#e94560"
            color="white"
            borderRadius="$3"
            onPress={() => router.push('/(main)/add-business')}
            pressStyle={{ backgroundColor: '#d63851' }}
            icon={<Ionicons name="add" size={18} color="white" />}
          >
            <Text color="white" fontSize={13} fontWeight="600">Ajoute</Text>
          </Button>
        </XStack>

        {/* Business Cards */}
        {mockBusinesses.map((business) => (
          <BusinessCard
            key={business.id}
            business={business}
            stats={mockBusinessStats[business.id]}
            onPress={() =>
              router.push({
                pathname: '/(main)/business/[id]',
                params: { id: business.id },
              })
            }
          />
        ))}

        {/* Empty state */}
        {mockBusinesses.length === 0 && (
          <YStack
            alignItems="center"
            justifyContent="center"
            padding="$8"
            backgroundColor="#1a1a2e"
            borderRadius="$4"
            borderWidth={1}
            borderColor="#333"
          >
            <Ionicons name="storefront-outline" size={48} color="#555" />
            <Text color="#8888aa" fontSize={16} marginTop="$3" textAlign="center">
              Ou poko gen okenn biznis
            </Text>
            <Text color="#555" fontSize={13} marginTop="$1" textAlign="center">
              Klike sou "Ajoute" pou kòmanse
            </Text>
          </YStack>
        )}

        {/* Bottom spacer */}
        <YStack height={40} />
      </YStack>
    </ScrollView>
  );
}
