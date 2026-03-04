// ============================================================
// APT Cashier - Select Business Screen
// Chwazi nan ki biznis ou pral travay (si plizye envitasyon)
// ============================================================

import React from 'react';
import { ScrollView } from 'react-native';
import { YStack, XStack, Text, Button, Card, H3 } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/contexts/AuthContext';
import { BUSINESS_TYPE_LABELS } from '@apt/config';
import type { CashierInvitation, BusinessType } from '@apt/types';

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

export default function SelectBusinessScreen() {
  const { invitations, selectBusiness, email, logout } = useAuth();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0a0a1a' }}>
      <YStack padding="$5" paddingTop="$8">
        {/* Header */}
        <YStack alignItems="center" marginBottom="$6">
          <YStack
            width={70}
            height={70}
            borderRadius={18}
            backgroundColor="#27ae6022"
            alignItems="center"
            justifyContent="center"
            marginBottom="$3"
          >
            <Ionicons name="checkmark-circle" size={36} color="#27ae60" />
          </YStack>
          <Text color="white" fontSize={20} fontWeight="bold">
            Envitasyon Verifye!
          </Text>
          <Text color="#888" fontSize={13} marginTop="$1">
            {email}
          </Text>
        </YStack>

        {/* Business Selection */}
        <Card
          backgroundColor="#1a1a2e"
          borderRadius="$4"
          padding="$4"
          borderWidth={1}
          borderColor="#333"
          marginBottom="$4"
        >
          <Text color="#aaa" fontSize={12} fontWeight="600" marginBottom="$1">
            CHWAZI BIZNIS OU
          </Text>
          <Text color="#888" fontSize={13} marginBottom="$4">
            Ou gen {invitations.length} envitasyon. Chwazi kote ou pral travay jodi a.
          </Text>

          <YStack gap="$3">
            {invitations.map((inv) => {
              const icon = TYPE_ICONS[inv.businessType] || 'business';
              const color = TYPE_COLORS[inv.businessType] || '#e94560';

              return (
                <Button
                  key={inv.id}
                  backgroundColor="#0f0f20"
                  borderColor="#333"
                  borderWidth={1}
                  borderRadius="$3"
                  height={80}
                  justifyContent="flex-start"
                  paddingHorizontal="$4"
                  onPress={() => selectBusiness(inv)}
                  pressStyle={{ backgroundColor: '#1a1a3e', borderColor: color }}
                >
                  <XStack alignItems="center" gap="$3" width="100%">
                    <YStack
                      width={50}
                      height={50}
                      borderRadius={14}
                      backgroundColor={color + '22'}
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Ionicons name={icon} size={24} color={color} />
                    </YStack>
                    <YStack flex={1}>
                      <Text color="white" fontSize={16} fontWeight="bold">
                        {inv.businessName}
                      </Text>
                      <XStack alignItems="center" gap="$2" marginTop={2}>
                        <YStack
                          backgroundColor={color + '22'}
                          paddingHorizontal="$2"
                          paddingVertical={2}
                          borderRadius="$1"
                        >
                          <Text color={color} fontSize={10} fontWeight="600">
                            {BUSINESS_TYPE_LABELS[inv.businessType as BusinessType] || inv.businessType}
                          </Text>
                        </YStack>
                        <Text color="#666" fontSize={11}>
                          Envite {new Date(inv.createdAt).toLocaleDateString('fr-HT')}
                        </Text>
                      </XStack>
                    </YStack>
                    <Ionicons name="chevron-forward" size={20} color="#555" />
                  </XStack>
                </Button>
              );
            })}
          </YStack>
        </Card>

        {/* Back */}
        <Button
          backgroundColor="transparent"
          borderColor="#333"
          borderWidth={1}
          borderRadius="$3"
          onPress={logout}
          pressStyle={{ backgroundColor: '#1a1a2e' }}
        >
          <XStack alignItems="center" gap="$2">
            <Ionicons name="arrow-back" size={18} color="#888" />
            <Text color="#888">Retounen</Text>
          </XStack>
        </Button>
      </YStack>
    </ScrollView>
  );
}
