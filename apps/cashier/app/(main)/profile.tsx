// ============================================================
// APT Cashier - Profile Screen (Profil)
// Switch kesye pou diferan peryòd/vakans
// ============================================================

import React, { useState } from 'react';
import { ScrollView, Alert, TouchableOpacity } from 'react-native';
import { YStack, XStack, Text, Card, Button, H4, Input } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/contexts/AuthContext';

const SHIFT_LABELS: Record<string, { label: string; ionicon: string; color: string }> = {
  morning: { label: 'Maten', ionicon: 'sunny-outline', color: '#f39c12' },
  afternoon: { label: 'Aprè-midi', ionicon: 'sunny', color: '#e67e22' },
  evening: { label: 'Aswè', ionicon: 'moon-outline', color: '#3498db' },
  night: { label: 'Nwit', ionicon: 'moon', color: '#8e44ad' },
};

export default function ProfileScreen() {
  const { cashierName, businessName, businessType, logout, switchCashier } = useAuth();
  const [currentShift, setCurrentShift] = useState<string>('morning');
  const [showSwitchDialog, setShowSwitchDialog] = useState(false);
  const [switchEmail, setSwitchEmail] = useState('');

  const handleLogout = () => {
    Alert.alert(
      'Dekonekte',
      'Eske ou sèten ou vle dekonekte?',
      [
        { text: 'Non', style: 'cancel' },
        {
          text: 'Wi',
          style: 'destructive',
          onPress: () => logout(),
        },
      ]
    );
  };

  const handleSwitchCashier = () => {
    if (!switchEmail.trim()) {
      Alert.alert('Erè', 'Tanpri antre imel nouvo kesye a');
      return;
    }

    Alert.alert(
      'Chanje Kesye',
      `Ou pral chanje kesye pou: ${switchEmail}\n\nSa ap fèmen sesyon ou epi lanse yon nouvo sesyon.`,
      [
        { text: 'Anile', style: 'cancel' },
        {
          text: 'Konfime',
          onPress: () => {
            switchCashier(switchEmail.trim());
            setSwitchEmail('');
            setShowSwitchDialog(false);
          },
        },
      ]
    );
  };

  const handleChangeShift = (shift: string) => {
    Alert.alert(
      'Chanje Peryòd',
      `Ou vle chanje pou peryòd ${SHIFT_LABELS[shift]?.label || shift}?`,
      [
        { text: 'Non', style: 'cancel' },
        {
          text: 'Wi',
          onPress: () => {
            setCurrentShift(shift);
            // TODO: Update in Firestore
          },
        },
      ]
    );
  };

  const shiftInfo = SHIFT_LABELS[currentShift] || SHIFT_LABELS.morning;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0a0a1a' }}>
      <YStack padding="$4" gap="$4">

        {/* Profile Header */}
        <YStack alignItems="center" padding="$4">
          <YStack
            width={80}
            height={80}
            borderRadius={40}
            backgroundColor="#e9456022"
            borderWidth={2}
            borderColor="#e94560"
            alignItems="center"
            justifyContent="center"
            marginBottom="$3"
          >
            <Ionicons name="person" size={36} color="#e94560" />
          </YStack>
          <Text color="white" fontSize={22} fontWeight="bold">
            {cashierName || 'Kesye'}
          </Text>
          <XStack alignItems="center" gap="$1" marginTop="$1">
            <Ionicons
              name={businessType === 'bar' ? 'wine' : businessType === 'bar_resto' ? 'beer' : 'restaurant'}
              size={14}
              color="#e94560"
            />
            <Text color="#e94560" fontSize={13}>{businessName}</Text>
          </XStack>
          <XStack
            backgroundColor={shiftInfo.color + '22'}
            paddingHorizontal="$3"
            paddingVertical="$1"
            borderRadius="$2"
            alignItems="center"
            gap="$1"
            marginTop="$2"
          >
            <Ionicons name={shiftInfo.ionicon as any} size={16} color={shiftInfo.color} />
            <Text color={shiftInfo.color} fontSize={13} fontWeight="600">
              Peryòd: {shiftInfo.label}
            </Text>
          </XStack>
        </YStack>

        {/* Shift Selection */}
        <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$4" borderColor="#333" borderWidth={1}>
          <XStack alignItems="center" gap="$2" marginBottom="$3">
            <Ionicons name="time" size={18} color="#3498db" />
            <Text color="white" fontSize={15} fontWeight="bold">Peryòd Travay</Text>
          </XStack>

          <YStack gap="$2">
            {Object.entries(SHIFT_LABELS).map(([key, val]) => (
              <TouchableOpacity key={key} onPress={() => handleChangeShift(key)}>
                <XStack
                  backgroundColor={currentShift === key ? val.color + '22' : '#0a0a1a'}
                  padding="$3"
                  borderRadius="$2"
                  alignItems="center"
                  justifyContent="space-between"
                  borderWidth={currentShift === key ? 2 : 1}
                  borderColor={currentShift === key ? val.color : '#222'}
                >
                  <XStack alignItems="center" gap="$3">
                    <Ionicons name={val.ionicon as any} size={22} color={val.color} />
                    <YStack>
                      <Text
                        color={currentShift === key ? 'white' : '#ccc'}
                        fontSize={14}
                        fontWeight={currentShift === key ? 'bold' : '400'}
                      >
                        {val.label}
                      </Text>
                      <Text color="#666" fontSize={11}>
                        {key === 'morning'
                          ? '6:00 AM - 12:00 PM'
                          : key === 'afternoon'
                          ? '12:00 PM - 6:00 PM'
                          : key === 'evening'
                          ? '6:00 PM - 12:00 AM'
                          : '12:00 AM - 6:00 AM'}
                      </Text>
                    </YStack>
                  </XStack>
                  {currentShift === key && (
                    <Ionicons name="checkmark-circle" size={22} color={val.color} />
                  )}
                </XStack>
              </TouchableOpacity>
            ))}
          </YStack>
        </Card>

        {/* Switch Cashier Section */}
        <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$4" borderColor="#333" borderWidth={1}>
          <XStack alignItems="center" gap="$2" marginBottom="$2">
            <Ionicons name="swap-horizontal" size={18} color="#f39c12" />
            <Text color="white" fontSize={15} fontWeight="bold">Chanje Kesye</Text>
          </XStack>
          <Text color="#888" fontSize={12} marginBottom="$3">
            Pou vakans oswa chanjman peryòd, ou ka pase kès la bay yon lòt kesye.
          </Text>

          {showSwitchDialog ? (
            <YStack gap="$3">
              <Input
                placeholder="Imel nouvo kesye a..."
                placeholderTextColor="#555"
                value={switchEmail}
                onChangeText={setSwitchEmail}
                backgroundColor="#0a0a1a"
                borderColor="#333"
                borderWidth={1}
                color="white"
                fontSize={14}
                borderRadius="$2"
                autoCapitalize="none"
                keyboardType="email-address"
              />
              <XStack gap="$2">
                <Button
                  flex={1}
                  backgroundColor="#333"
                  borderRadius="$2"
                  onPress={() => {
                    setShowSwitchDialog(false);
                    setSwitchEmail('');
                  }}
                >
                  <Text color="white" fontSize={13}>Anile</Text>
                </Button>
                <Button
                  flex={1}
                  backgroundColor="#f39c12"
                  borderRadius="$2"
                  onPress={handleSwitchCashier}
                  pressStyle={{ backgroundColor: '#e67e22' }}
                >
                  <Text color="white" fontSize={13} fontWeight="bold">Konfime</Text>
                </Button>
              </XStack>
            </YStack>
          ) : (
            <Button
              backgroundColor="#f39c1222"
              borderColor="#f39c1244"
              borderWidth={1}
              borderRadius="$2"
              onPress={() => setShowSwitchDialog(true)}
            >
              <XStack alignItems="center" gap="$2">
                <Ionicons name="people" size={16} color="#f39c12" />
                <Text color="#f39c12" fontSize={14} fontWeight="600">Pase Kès Bay Lòt Kesye</Text>
              </XStack>
            </Button>
          )}
        </Card>

        {/* Data Sync Info */}
        <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$4" borderColor="#333" borderWidth={1}>
          <XStack alignItems="center" gap="$2" marginBottom="$2">
            <Ionicons name="cloud-upload" size={18} color="#27ae60" />
            <Text color="white" fontSize={15} fontWeight="bold">Senkronizasyon Done</Text>
          </XStack>
          <YStack gap="$2">
            <XStack alignItems="center" gap="$2">
              <Ionicons name="checkmark-circle" size={14} color="#27ae60" />
              <Text color="#ccc" fontSize={12}>Done aktyalize chak 1 minit</Text>
            </XStack>
            <XStack alignItems="center" gap="$2">
              <Ionicons name="time" size={14} color="#3498db" />
              <Text color="#ccc" fontSize={12}>Sovgad otomatik: 9:00 AM & 10:00 PM</Text>
            </XStack>
            <XStack alignItems="center" gap="$2">
              <Ionicons name="hourglass" size={14} color="#f39c12" />
              <Text color="#ccc" fontSize={12}>Done kenbe pou 24h</Text>
            </XStack>
          </YStack>
        </Card>

        {/* Logout */}
        <Button
          backgroundColor="#e9456022"
          borderColor="#e9456044"
          borderWidth={1}
          borderRadius="$3"
          height={50}
          onPress={handleLogout}
          pressStyle={{ backgroundColor: '#e9456033' }}
        >
          <XStack alignItems="center" gap="$2">
            <Ionicons name="log-out" size={18} color="#e94560" />
            <Text color="#e94560" fontSize={15} fontWeight="bold">Dekonekte</Text>
          </XStack>
        </Button>

        <YStack height={20} />
      </YStack>
    </ScrollView>
  );
}
