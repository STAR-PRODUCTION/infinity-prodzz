// ============================================================
// APT Admin - BusinessCard Component
// Kat pou afiche yon biznis sou dashboard prensipal
// ============================================================

import React from 'react';
import { YStack, XStack, Text, Card } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { BUSINESS_TYPE_LABELS } from '@apt/config';
import type { Business, BusinessStats } from '@apt/types';
import { formatCurrency } from '@apt/utils';

const TYPE_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  restaurant: 'restaurant',
  hotel: 'bed',
  bar: 'wine',
  bar_resto: 'beer',
};

const TYPE_COLORS: Record<string, string> = {
  restaurant: '#533483',
  hotel: '#e94560',
  bar: '#0f3460',
  bar_resto: '#f39c12',
};

interface BusinessCardProps {
  business: Business;
  stats?: BusinessStats;
  onPress: () => void;
}

export function BusinessCard({ business, stats, onPress }: BusinessCardProps) {
  const color = TYPE_COLORS[business.type] || '#1a1a2e';
  const icon = TYPE_ICONS[business.type] || 'business';

  return (
    <Card
      elevate
      bordered
      padding="$4"
      backgroundColor="$background"
      borderRadius="$4"
      pressTheme
      onPress={onPress}
      marginBottom="$3"
    >
      <XStack alignItems="center" gap="$3">
        <YStack
          width={50}
          height={50}
          borderRadius={12}
          backgroundColor={color + '22'}
          alignItems="center"
          justifyContent="center"
        >
          <Ionicons name={icon} size={24} color={color} />
        </YStack>

        <YStack flex={1}>
          <Text fontSize={18} fontWeight="bold" color="$color">
            {business.name}
          </Text>
          <Text fontSize={13} color={color} fontWeight="600">
            {BUSINESS_TYPE_LABELS[business.type]}
          </Text>
        </YStack>

        <Ionicons name="chevron-forward" size={20} color="#666" />
      </XStack>

      {stats && (
        <XStack marginTop="$3" gap="$3" flexWrap="wrap">
          <YStack flex={1} minWidth={80}>
            <Text fontSize={11} color="$colorSubtle">Revni Jodi a</Text>
            <Text fontSize={16} fontWeight="bold" color="#27ae60">
              {formatCurrency(stats.totalRevenue)}
            </Text>
          </YStack>
          <YStack flex={1} minWidth={80}>
            <Text fontSize={11} color="$colorSubtle">Kòmand</Text>
            <Text fontSize={16} fontWeight="bold" color="$color">
              {stats.totalOrders}
            </Text>
          </YStack>
          <YStack flex={1} minWidth={80}>
            <Text fontSize={11} color="$colorSubtle">Pwofi Nèt</Text>
            <Text fontSize={16} fontWeight="bold" color={stats.netProfit >= 0 ? '#27ae60' : '#e74c3c'}>
              {formatCurrency(stats.netProfit)}
            </Text>
          </YStack>
        </XStack>
      )}
    </Card>
  );
}
