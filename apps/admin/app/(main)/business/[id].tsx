// ============================================================
// APT Admin - Business Detail Page
// Paj detay biznis avèk tab entèn: Tablo, Envantè, Pri, Pèsonèl, Resi
// ============================================================

import React, { useState, useMemo } from 'react';
import { YStack, XStack, Text, Button, ScrollView } from 'tamagui';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BUSINESS_TYPE_LABELS } from '@apt/config';
import {
  mockBusinesses,
  mockBusinessStats,
  mockProducts,
  mockStaff,
  mockReceipts,
  mockExpenses,
} from '@/data/mockData';

// Tab components
import { DashboardTab } from '@/components/business/DashboardTab';
import { InventoryTab } from '@/components/business/InventoryTab';
import { PricingTab } from '@/components/business/PricingTab';
import { StaffTab } from '@/components/business/StaffTab';
import { ReceiptsTab } from '@/components/business/ReceiptsTab';

type TabId = 'dashboard' | 'inventory' | 'pricing' | 'staff' | 'receipts';

interface TabDef {
  id: TabId;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

const TABS: TabDef[] = [
  { id: 'dashboard', label: 'Tablo', icon: 'bar-chart', color: '#3498db' },
  { id: 'inventory', label: 'Envantè', icon: 'cube', color: '#f39c12' },
  { id: 'pricing', label: 'Pri', icon: 'pricetag', color: '#27ae60' },
  { id: 'staff', label: 'Pèsonèl', icon: 'people', color: '#9b59b6' },
  { id: 'receipts', label: 'Resi', icon: 'receipt', color: '#e94560' },
];

export default function BusinessDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');

  // Get business data
  const business = mockBusinesses.find((b) => b.id === id);
  const stats = mockBusinessStats[id || ''];

  const businessProducts = useMemo(
    () => mockProducts.filter((p) => p.businessId === id),
    [id]
  );
  const businessStaff = useMemo(
    () => mockStaff.filter((s) => s.businessId === id),
    [id]
  );
  const businessReceipts = useMemo(
    () => mockReceipts.filter((r) => r.businessId === id),
    [id]
  );
  const businessExpenses = useMemo(
    () => mockExpenses.filter((e) => e.businessId === id),
    [id]
  );

  if (!business || !stats) {
    return (
      <YStack flex={1} backgroundColor="#0a0a1a" alignItems="center" justifyContent="center">
        <Ionicons name="alert-circle" size={48} color="#e74c3c" />
        <Text color="white" fontSize={16} marginTop="$3">Biznis sa a pa egziste</Text>
        <Button
          marginTop="$4"
          backgroundColor="#e94560"
          onPress={() => router.back()}
          pressStyle={{ backgroundColor: '#d63851' }}
        >
          <Text color="white" fontWeight="bold">Retounen</Text>
        </Button>
      </YStack>
    );
  }

  const handleUpdatePrice = (productId: string, newPrice: number) => {
    // TODO: Update in Firestore — for now mock only
    const product = businessProducts.find((p) => p.id === productId);
    if (product) {
      product.sellingPrice = newPrice;
    }
  };

  const typeColor =
    business.type === 'bar'
      ? '#0f3460'
      : business.type === 'restaurant'
      ? '#533483'
      : business.type === 'bar_resto'
      ? '#f39c12'
      : '#e94560';

  return (
    <YStack flex={1} backgroundColor="#0a0a1a">
      {/* Business Header */}
      <YStack
        paddingHorizontal="$4"
        paddingVertical="$3"
        backgroundColor="#1a1a2e"
        borderBottomWidth={1}
        borderBottomColor="#333"
      >
        <XStack alignItems="center" gap="$3">
          <YStack
            width={44}
            height={44}
            borderRadius={12}
            backgroundColor={typeColor + '33'}
            alignItems="center"
            justifyContent="center"
          >
            <Ionicons
              name={
                business.type === 'bar'
                  ? 'wine'
                  : business.type === 'restaurant'
                  ? 'restaurant'
                  : business.type === 'bar_resto'
                  ? 'beer'
                  : 'bed'
              }
              size={22}
              color={typeColor}
            />
          </YStack>
          <YStack flex={1}>
            <Text color="white" fontSize={18} fontWeight="bold">{business.name}</Text>
            <XStack alignItems="center" gap="$2">
              <YStack
                backgroundColor={typeColor + '22'}
                paddingHorizontal="$2"
                paddingVertical={2}
                borderRadius="$1"
              >
                <Text color={typeColor} fontSize={10} fontWeight="600">
                  {BUSINESS_TYPE_LABELS[business.type]}
                </Text>
              </YStack>
              <Text color="#888" fontSize={11}>
                {stats.totalRevenue.toLocaleString()} HTG jodi a
              </Text>
            </XStack>
          </YStack>
        </XStack>
      </YStack>

      {/* Tab Bar */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 12, paddingVertical: 8 }}
        style={{ maxHeight: 52, backgroundColor: '#0f0f20' }}
      >
        <XStack gap="$2">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const showTab =
              tab.id !== 'pricing' || business.type === 'bar' || business.type === 'bar_resto';
            if (!showTab) return null;

            return (
              <Button
                key={tab.id}
                backgroundColor={isActive ? tab.color + '22' : 'transparent'}
                borderColor={isActive ? tab.color : 'transparent'}
                borderWidth={isActive ? 1 : 0}
                borderRadius="$3"
                paddingHorizontal="$3"
                height={36}
                onPress={() => setActiveTab(tab.id)}
                pressStyle={{ opacity: 0.8 }}
              >
                <XStack alignItems="center" gap="$1">
                  <Ionicons
                    name={tab.icon}
                    size={14}
                    color={isActive ? tab.color : '#666'}
                  />
                  <Text
                    color={isActive ? tab.color : '#666'}
                    fontSize={12}
                    fontWeight={isActive ? 'bold' : '400'}
                  >
                    {tab.label}
                  </Text>
                </XStack>
              </Button>
            );
          })}
        </XStack>
      </ScrollView>

      {/* Tab Content */}
      <YStack flex={1}>
        {activeTab === 'dashboard' && (
          <DashboardTab businessId={id!} stats={stats} />
        )}
        {activeTab === 'inventory' && (
          <InventoryTab
            businessId={id!}
            products={businessProducts}
            businessType={business.type}
          />
        )}
        {activeTab === 'pricing' && (
          <PricingTab
            businessId={id!}
            products={businessProducts}
            onUpdatePrice={handleUpdatePrice}
          />
        )}
        {activeTab === 'staff' && (
          <StaffTab businessId={id!} staff={businessStaff} />
        )}
        {activeTab === 'receipts' && (
          <ReceiptsTab
            businessId={id!}
            receipts={businessReceipts}
            expenses={businessExpenses}
          />
        )}
      </YStack>
    </YStack>
  );
}
