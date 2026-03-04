// ============================================================
// APT Cashier - Create Password Screen
// Kreye modpas + antre non konplè → finalize otantifikasyon
// ============================================================

import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { YStack, XStack, Text, Input, Button, Card, Spinner } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/contexts/AuthContext';

export default function CreatePasswordScreen() {
  const { createPassword, businessName, businessType, logout } = useAuth();
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validations = {
    hasName: fullName.trim().length >= 3,
    hasMinLength: password.length >= 8,
    hasUppercase: /[A-Z]/.test(password),
    hasDigit: /\d/.test(password),
    passwordsMatch: password === confirmPassword && password.length > 0,
  };

  const isValid = Object.values(validations).every(Boolean);

  const handleSubmit = async () => {
    if (!isValid) return;
    setLoading(true);
    await createPassword(password, fullName.trim());
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: '#0a0a1a' }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}>
        {/* Business Banner */}
        <Card
          backgroundColor="#1a1a2e"
          borderRadius="$4"
          padding="$4"
          borderWidth={1}
          borderColor="#e9456044"
          marginBottom="$5"
          alignItems="center"
        >
          <YStack
            width={56}
            height={56}
            borderRadius={14}
            backgroundColor="#e9456022"
            alignItems="center"
            justifyContent="center"
            marginBottom="$2"
          >
            <Ionicons
              name={businessType === 'bar' ? 'wine' : businessType === 'bar_resto' ? 'beer' : 'restaurant'}
              size={28}
              color="#e94560"
            />
          </YStack>
          <Text color="white" fontSize={18} fontWeight="bold">{businessName}</Text>
          <Text color="#888" fontSize={12} marginTop="$1">
            Ou pral travay nan biznis sa a
          </Text>
        </Card>

        {/* Form */}
        <Card
          backgroundColor="#1a1a2e"
          borderRadius="$4"
          padding="$5"
          borderWidth={1}
          borderColor="#333"
        >
          <Text color="white" fontSize={18} fontWeight="bold" marginBottom="$1">
            Kreye Kont Ou
          </Text>
          <Text color="#888" fontSize={13} marginBottom="$4">
            Antre non konplè w ak yon modpas
          </Text>

          {/* Full Name */}
          <Text color="#aaa" fontSize={12} fontWeight="600" marginBottom="$1">NON KONPLÈ</Text>
          <Input
            value={fullName}
            onChangeText={setFullName}
            placeholder="Ex: Marie Joseph"
            placeholderTextColor="#555"
            backgroundColor="#0f0f20"
            borderColor={fullName && !validations.hasName ? '#e74c3c' : '#333'}
            color="white"
            fontSize={15}
            marginBottom="$3"
          />

          {/* Password */}
          <Text color="#aaa" fontSize={12} fontWeight="600" marginBottom="$1">MODPAS</Text>
          <XStack marginBottom="$3">
            <Input
              flex={1}
              value={password}
              onChangeText={setPassword}
              placeholder="8+ karaktè"
              placeholderTextColor="#555"
              backgroundColor="#0f0f20"
              borderColor="#333"
              color="white"
              fontSize={15}
              secureTextEntry={!showPassword}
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
              <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={20} color="#888" />
            </Button>
          </XStack>

          {/* Confirm Password */}
          <Text color="#aaa" fontSize={12} fontWeight="600" marginBottom="$1">KONFIME MODPAS</Text>
          <Input
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Antre modpas la ankò"
            placeholderTextColor="#555"
            backgroundColor="#0f0f20"
            borderColor={confirmPassword && !validations.passwordsMatch ? '#e74c3c' : '#333'}
            color="white"
            fontSize={15}
            secureTextEntry={!showPassword}
            marginBottom="$3"
          />

          {/* Validation Checklist */}
          <YStack gap="$1" marginBottom="$4">
            {[
              { key: 'hasName', label: 'Non konplè (3+ karaktè)' },
              { key: 'hasMinLength', label: '8 karaktè minimòm' },
              { key: 'hasUppercase', label: 'Omwen yon lèt majiskil' },
              { key: 'hasDigit', label: 'Omwen yon chif' },
              { key: 'passwordsMatch', label: 'Modpas yo matche' },
            ].map(({ key, label }) => (
              <XStack key={key} alignItems="center" gap="$2">
                <Ionicons
                  name={validations[key as keyof typeof validations] ? 'checkmark-circle' : 'ellipse-outline'}
                  size={16}
                  color={validations[key as keyof typeof validations] ? '#27ae60' : '#555'}
                />
                <Text
                  color={validations[key as keyof typeof validations] ? '#27ae60' : '#555'}
                  fontSize={12}
                >
                  {label}
                </Text>
              </XStack>
            ))}
          </YStack>

          {/* Submit */}
          <Button
            backgroundColor="#e94560"
            color="white"
            fontWeight="bold"
            fontSize={16}
            height={52}
            borderRadius="$3"
            onPress={handleSubmit}
            disabled={!isValid || loading}
            opacity={!isValid || loading ? 0.5 : 1}
            pressStyle={{ backgroundColor: '#d63851' }}
          >
            {loading ? (
              <XStack alignItems="center" gap="$2">
                <Spinner size="small" color="white" />
                <Text color="white" fontWeight="bold">Kreyasyon...</Text>
              </XStack>
            ) : (
              <XStack alignItems="center" gap="$2">
                <Ionicons name="shield-checkmark" size={20} color="white" />
                <Text color="white" fontWeight="bold" fontSize={16}>Kreye Kont</Text>
              </XStack>
            )}
          </Button>
        </Card>

        {/* Back */}
        <Button
          backgroundColor="transparent"
          marginTop="$4"
          onPress={logout}
          pressStyle={{ opacity: 0.7 }}
        >
          <XStack alignItems="center" gap="$2">
            <Ionicons name="arrow-back" size={16} color="#555" />
            <Text color="#555" fontSize={13}>Retounen</Text>
          </XStack>
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
