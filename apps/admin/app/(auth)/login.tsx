// ============================================================
// APT Admin - Login Screen
// Premye ekran: koneksyon oswa inisyalizasyon sistèm
// ============================================================

import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { YStack, XStack, Text, Input, Button, Card, Spinner, H2, Paragraph } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/contexts/AuthContext';

export default function LoginScreen() {
  const { login, initializeSystem, error, authState, clearError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [initCredentials, setInitCredentials] = useState<{ email: string; password: string } | null>(null);

  const isLoading = authState === 'loading';

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) return;
    await login(email.trim(), password);
  };

  const handleInitialize = async () => {
    try {
      const creds = await initializeSystem();
      setInitCredentials(creds);
      setInitialized(true);
      setEmail(creds.email);
      setPassword(creds.password);
    } catch {
      // Error handled in context
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: '#0a0a1a' }}
    >
      <YStack flex={1} justifyContent="center" alignItems="center" padding="$6">
        {/* Logo / Header */}
        <YStack alignItems="center" marginBottom="$8">
          <YStack
            width={80}
            height={80}
            borderRadius={20}
            backgroundColor="#e9456022"
            alignItems="center"
            justifyContent="center"
            marginBottom="$4"
          >
            <Ionicons name="shield-checkmark" size={40} color="#e94560" />
          </YStack>
          <H2 color="white" textAlign="center">APT Admin</H2>
          <Paragraph color="#8888aa" textAlign="center" marginTop="$1">
            Sistèm Jesyon Biznis
          </Paragraph>
        </YStack>

        {/* Login Card */}
        <Card
          bordered
          elevate
          padding="$5"
          width="100%"
          maxWidth={400}
          backgroundColor="#1a1a2e"
          borderRadius="$4"
        >
          {/* Init credentials message */}
          {initCredentials && (
            <YStack
              backgroundColor="#27ae6022"
              borderRadius="$3"
              padding="$3"
              marginBottom="$4"
              borderWidth={1}
              borderColor="#27ae6044"
            >
              <XStack alignItems="center" gap="$2">
                <Ionicons name="checkmark-circle" size={16} color="#27ae60" />
                <Text color="#27ae60" fontWeight="bold" fontSize={13}>
                  Kont admin kreye!
                </Text>
              </XStack>
              <Text color="#27ae60" fontSize={12} marginTop="$1">
                Imel: {initCredentials.email}
              </Text>
              <Text color="#27ae60" fontSize={12}>
                Modpas tanporè: {initCredentials.password}
              </Text>
            </YStack>
          )}

          {/* Error message */}
          {error && (
            <YStack
              backgroundColor="#e74c3c22"
              borderRadius="$3"
              padding="$3"
              marginBottom="$4"
              borderWidth={1}
              borderColor="#e74c3c44"
            >
              <Text color="#e74c3c" fontSize={13}>{error}</Text>
            </YStack>
          )}

          {/* Email */}
          <Text color="#aaa" fontSize={12} marginBottom="$1" fontWeight="600">IMEL</Text>
          <Input
            value={email}
            onChangeText={(t) => { setEmail(t); clearError(); }}
            placeholder="admin@apt-system.com"
            placeholderTextColor="#555"
            backgroundColor="#0f0f20"
            borderColor="#333"
            color="white"
            fontSize={15}
            marginBottom="$4"
            autoCapitalize="none"
            keyboardType="email-address"
            editable={!isLoading}
          />

          {/* Password */}
          <Text color="#aaa" fontSize={12} marginBottom="$1" fontWeight="600">MODPAS</Text>
          <XStack marginBottom="$5">
            <Input
              flex={1}
              value={password}
              onChangeText={(t) => { setPassword(t); clearError(); }}
              placeholder="••••••••"
              placeholderTextColor="#555"
              backgroundColor="#0f0f20"
              borderColor="#333"
              color="white"
              fontSize={15}
              secureTextEntry={!showPassword}
              editable={!isLoading}
            />
            <Button
              position="absolute"
              right={0}
              top={0}
              bottom={0}
              backgroundColor="transparent"
              onPress={() => setShowPassword(!showPassword)}
              paddingHorizontal="$3"
            >
              <Ionicons
                name={showPassword ? 'eye-off' : 'eye'}
                size={20}
                color="#666"
              />
            </Button>
          </XStack>

          {/* Login button */}
          <Button
            backgroundColor="#e94560"
            color="white"
            fontWeight="bold"
            fontSize={16}
            height={50}
            borderRadius="$3"
            onPress={handleLogin}
            disabled={isLoading || !email.trim() || !password.trim()}
            opacity={isLoading || !email.trim() || !password.trim() ? 0.6 : 1}
            pressStyle={{ backgroundColor: '#d63851' }}
          >
            {isLoading ? <Spinner color="white" /> : 'Konekte'}
          </Button>
        </Card>

        {/* Initialize system button */}
        {!initialized && (
          <Button
            marginTop="$5"
            backgroundColor="transparent"
            borderColor="#333"
            borderWidth={1}
            color="#8888aa"
            fontSize={13}
            onPress={handleInitialize}
            disabled={isLoading}
            borderRadius="$3"
            pressStyle={{ backgroundColor: '#1a1a2e' }}
          >
            <Ionicons name="rocket" size={16} color="#8888aa" />
            <Text color="#8888aa" marginLeft="$2" fontSize={13}>
              Premye fwa? Inisyalize sistèm nan
            </Text>
          </Button>
        )}
      </YStack>
    </KeyboardAvoidingView>
  );
}
