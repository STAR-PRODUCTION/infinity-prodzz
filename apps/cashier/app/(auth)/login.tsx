// ============================================================
// APT Cashier - Login Screen
// Kesye login ak imèl → verifye envitasyon
// ============================================================

import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { YStack, XStack, Text, Input, Button, Card, Spinner } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/contexts/AuthContext';

export default function LoginScreen() {
  const { checkInvitations, authState } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email.trim()) {
      setError('Antre imèl ou tanpri');
      return;
    }
    setError('');
    setLoading(true);

    const found = await checkInvitations(email.trim());
    if (!found) {
      setError('Pa gen envitasyon pou imèl sa a. Kontakte administratè w la.');
    }
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: '#0a0a1a' }}
    >
      <YStack flex={1} justifyContent="center" paddingHorizontal="$5">
        {/* Logo */}
        <YStack alignItems="center" marginBottom="$8">
          <YStack
            width={90}
            height={90}
            borderRadius={22}
            backgroundColor="#e9456022"
            alignItems="center"
            justifyContent="center"
            marginBottom="$4"
          >
            <Ionicons name="cash-outline" size={44} color="#e94560" />
          </YStack>
          <Text color="white" fontSize={28} fontWeight="bold">
            APT Kesye
          </Text>
          <Text color="#888" fontSize={14} marginTop="$1">
            Sistèm Jesyon Ba & Restoran
          </Text>
        </YStack>

        {/* Login Card */}
        <Card
          backgroundColor="#1a1a2e"
          borderRadius="$4"
          padding="$5"
          borderWidth={1}
          borderColor="#333"
          elevate
        >
          <Text color="white" fontSize={18} fontWeight="bold" marginBottom="$1">
            Konekte
          </Text>
          <Text color="#888" fontSize={13} marginBottom="$4">
            Antre imèl administratè a ba w la
          </Text>

          {/* Email Input */}
          <Text color="#aaa" fontSize={12} fontWeight="600" marginBottom="$1">
            IMÈL
          </Text>
          <Input
            value={email}
            onChangeText={(t) => { setEmail(t); setError(''); }}
            placeholder="name@example.com"
            placeholderTextColor="#555"
            backgroundColor="#0f0f20"
            borderColor={error ? '#e74c3c' : '#333'}
            color="white"
            fontSize={15}
            autoCapitalize="none"
            keyboardType="email-address"
            marginBottom={error ? '$1' : '$4'}
          />

          {error ? (
            <XStack alignItems="center" gap="$2" marginBottom="$4">
              <Ionicons name="alert-circle" size={14} color="#e74c3c" />
              <Text color="#e74c3c" fontSize={12}>{error}</Text>
            </XStack>
          ) : null}

          {/* Login Button */}
          <Button
            backgroundColor="#e94560"
            color="white"
            fontWeight="bold"
            fontSize={16}
            height={52}
            borderRadius="$3"
            onPress={handleLogin}
            disabled={loading || !email.trim()}
            opacity={loading || !email.trim() ? 0.6 : 1}
            pressStyle={{ backgroundColor: '#d63851' }}
          >
            {loading ? (
              <XStack alignItems="center" gap="$2">
                <Spinner size="small" color="white" />
                <Text color="white" fontWeight="bold">Verifikasyon...</Text>
              </XStack>
            ) : (
              <XStack alignItems="center" gap="$2">
                <Ionicons name="log-in" size={20} color="white" />
                <Text color="white" fontWeight="bold" fontSize={16}>Konekte</Text>
              </XStack>
            )}
          </Button>
        </Card>

        {/* Help Text */}
        <YStack alignItems="center" marginTop="$6">
          <Text color="#555" fontSize={12} textAlign="center">
            Si ou pa gen envitasyon, kontakte{'\n'}administratè biznis ou a
          </Text>
        </YStack>
      </YStack>
    </KeyboardAvoidingView>
  );
}
