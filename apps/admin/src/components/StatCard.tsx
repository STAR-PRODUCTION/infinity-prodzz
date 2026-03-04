// ============================================================
// APT Admin - StatCard Component
// Kat statistik pou dashboard
// ============================================================

import React from 'react';
import { YStack, XStack, Text, Card } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';

interface StatCardProps {
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  subtitle?: string;
  onPress?: () => void;
}

export function StatCard({ title, value, icon, color, subtitle, onPress }: StatCardProps) {
  return (
    <Card
      elevate
      bordered
      padding="$4"
      backgroundColor="$background"
      borderRadius="$4"
      flex={1}
      minWidth={150}
      pressTheme
      onPress={onPress}
      borderLeftWidth={4}
      borderLeftColor={color}
    >
      <XStack justifyContent="space-between" alignItems="flex-start">
        <YStack flex={1}>
          <Text fontSize={12} color="$colorSubtle" textTransform="uppercase" fontWeight="600">
            {title}
          </Text>
          <Text fontSize={24} fontWeight="bold" color="$color" marginTop="$1">
            {value}
          </Text>
          {subtitle && (
            <Text fontSize={11} color="$colorSubtle" marginTop="$1">
              {subtitle}
            </Text>
          )}
        </YStack>
        <YStack
          width={40}
          height={40}
          borderRadius={20}
          backgroundColor={color + '22'}
          alignItems="center"
          justifyContent="center"
        >
          <Ionicons name={icon} size={20} color={color} />
        </YStack>
      </XStack>
    </Card>
  );
}
