// ============================================================
// APT Admin - Add Business Screen
// Fòm pou ajoute yon nouvo biznis
// ============================================================

import React, { useState } from 'react';
import { ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { YStack, XStack, Text, Input, Button, Card, H3, RadioGroup } from 'tamagui';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BUSINESS_TYPE_LABELS, TAB_MODE_LABELS, STAFF_ROLE_LABELS } from '@apt/config';
import type { BusinessType } from '@apt/types';

const BUSINESS_TYPES: { value: BusinessType; label: string; icon: keyof typeof Ionicons.glyphMap; color: string }[] = [
  { value: 'restaurant', label: BUSINESS_TYPE_LABELS.restaurant, icon: 'restaurant', color: '#533483' },
  { value: 'hotel', label: BUSINESS_TYPE_LABELS.hotel, icon: 'bed', color: '#e94560' },
  { value: 'bar', label: BUSINESS_TYPE_LABELS.bar, icon: 'wine', color: '#0f3460' },
  { value: 'bar_resto', label: BUSINESS_TYPE_LABELS.bar_resto, icon: 'beer', color: '#f39c12' },
];

export default function AddBusinessScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [type, setType] = useState<BusinessType | ''>('');
  const [multiTab, setMultiTab] = useState(true);
  const [cashierName, setCashierName] = useState('');
  const [cookName, setCookName] = useState('');

  const showExtraOptions = type === 'bar_resto' || type === 'restaurant';

  const handleSubmit = () => {
    if (!name.trim() || !type) return;
    // TODO: Kreye biznis nan Firestore
    // Pou kounye a, jis retounen nan dashboard
    Alert.alert('Siksè', `Biznis "${name}" (${BUSINESS_TYPE_LABELS[type as BusinessType]}) kreye!`);
    router.back();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: '#0a0a1a' }}
    >
      <ScrollView style={{ flex: 1 }}>
        <YStack padding="$4" gap="$4">

          {/* Business Name */}
          <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#333">
            <Text color="#aaa" fontSize={12} fontWeight="600" marginBottom="$2">
              NON BIZNIS LA *
            </Text>
            <Input
              value={name}
              onChangeText={setName}
              placeholder="Ex: Lakay Grill & Bar"
              placeholderTextColor="#555"
              backgroundColor="#0f0f20"
              borderColor="#333"
              color="white"
              fontSize={15}
            />
          </Card>

          {/* Business Type */}
          <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#333">
            <Text color="#aaa" fontSize={12} fontWeight="600" marginBottom="$3">
              TIP BIZNIS *
            </Text>
            <YStack gap="$2">
              {BUSINESS_TYPES.map((bt) => {
                const isSelected = type === bt.value;
                return (
                  <Button
                    key={bt.value}
                    backgroundColor={isSelected ? bt.color + '22' : '#0f0f20'}
                    borderColor={isSelected ? bt.color : '#333'}
                    borderWidth={isSelected ? 2 : 1}
                    borderRadius="$3"
                    height={56}
                    justifyContent="flex-start"
                    paddingHorizontal="$4"
                    onPress={() => setType(bt.value)}
                    pressStyle={{ opacity: 0.8 }}
                  >
                    <XStack alignItems="center" gap="$3">
                      <YStack
                        width={36}
                        height={36}
                        borderRadius={10}
                        backgroundColor={bt.color + '33'}
                        alignItems="center"
                        justifyContent="center"
                      >
                        <Ionicons name={bt.icon} size={18} color={bt.color} />
                      </YStack>
                      <Text
                        color={isSelected ? 'white' : '#aaa'}
                        fontSize={15}
                        fontWeight={isSelected ? 'bold' : '400'}
                      >
                        {bt.label}
                      </Text>
                      {isSelected && (
                        <Ionicons name="checkmark-circle" size={20} color={bt.color} style={{ marginLeft: 'auto' }} />
                      )}
                    </XStack>
                  </Button>
                );
              })}
            </YStack>
          </Card>

          {/* Extra options for bar/resto or restaurant */}
          {showExtraOptions && (
            <Card backgroundColor="#1a1a2e" borderRadius="$4" padding="$4" borderWidth={1} borderColor="#333">
              <Text color="#aaa" fontSize={12} fontWeight="600" marginBottom="$3">
                OPSYON SIPLEMANTÈ (Opsyonèl)
              </Text>

              {/* Tab mode */}
              <Text color="#ccc" fontSize={13} fontWeight="600" marginBottom="$2">
                Mòd Tab
              </Text>
              <XStack gap="$2" marginBottom="$4">
                <Button
                  flex={1}
                  backgroundColor={multiTab ? '#f39c1222' : '#0f0f20'}
                  borderColor={multiTab ? '#f39c12' : '#333'}
                  borderWidth={multiTab ? 2 : 1}
                  borderRadius="$3"
                  onPress={() => setMultiTab(true)}
                  paddingVertical="$3"
                >
                  <YStack alignItems="center" gap="$1">
                    <Ionicons name="grid" size={20} color={multiTab ? '#f39c12' : '#666'} />
                    <Text color={multiTab ? 'white' : '#888'} fontSize={11} textAlign="center">
                      Multi-Tab
                    </Text>
                    <Text color="#666" fontSize={9} textAlign="center">
                      Yon tablet pa tab
                    </Text>
                  </YStack>
                </Button>
                <Button
                  flex={1}
                  backgroundColor={!multiTab ? '#3498db22' : '#0f0f20'}
                  borderColor={!multiTab ? '#3498db' : '#333'}
                  borderWidth={!multiTab ? 2 : 1}
                  borderRadius="$3"
                  onPress={() => setMultiTab(false)}
                  paddingVertical="$3"
                >
                  <YStack alignItems="center" gap="$1">
                    <Ionicons name="phone-portrait" size={20} color={!multiTab ? '#3498db' : '#666'} />
                    <Text color={!multiTab ? 'white' : '#888'} fontSize={11} textAlign="center">
                      One-Tab
                    </Text>
                    <Text color="#666" fontSize={9} textAlign="center">
                      Yon sèvè, tout tab
                    </Text>
                  </YStack>
                </Button>
              </XStack>

              {/* Cashier */}
              <Text color="#ccc" fontSize={13} fontWeight="600" marginBottom="$1">
                Kesye (Opsyonèl)
              </Text>
              <Input
                value={cashierName}
                onChangeText={setCashierName}
                placeholder="Non kesye a"
                placeholderTextColor="#555"
                backgroundColor="#0f0f20"
                borderColor="#333"
                color="white"
                fontSize={14}
                marginBottom="$3"
              />

              {/* Cook */}
              <Text color="#ccc" fontSize={13} fontWeight="600" marginBottom="$1">
                Kizinyè (Opsyonèl)
              </Text>
              <Input
                value={cookName}
                onChangeText={setCookName}
                placeholder="Non kizinyè a"
                placeholderTextColor="#555"
                backgroundColor="#0f0f20"
                borderColor="#333"
                color="white"
                fontSize={14}
              />
            </Card>
          )}

          {/* Submit */}
          <Button
            backgroundColor="#e94560"
            color="white"
            fontWeight="bold"
            fontSize={16}
            height={54}
            borderRadius="$3"
            onPress={handleSubmit}
            disabled={!name.trim() || !type}
            opacity={!name.trim() || !type ? 0.5 : 1}
            pressStyle={{ backgroundColor: '#d63851' }}
            icon={<Ionicons name="add-circle" size={20} color="white" />}
          >
            <Text color="white" fontWeight="bold" fontSize={16}>Kreye Biznis</Text>
          </Button>

          <YStack height={40} />
        </YStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
