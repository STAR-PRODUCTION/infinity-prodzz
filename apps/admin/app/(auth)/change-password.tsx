// ============================================================
// APT Admin - Change Password Screen
// Twazyèm etap: chanje modpas tanporè a
// ============================================================

import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { YStack, Text, Input, Button, Card, Spinner, H2, Paragraph } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/contexts/AuthContext';

export default function ChangePasswordScreen() {
  const { changePassword, error, clearError, userProfile } = useAuth();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleSubmit = async () => {
    setLocalError('');

    if (newPassword.length < 8) {
      setLocalError('Modpas la dwe gen omwen 8 karaktè.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setLocalError('Modpas yo pa matche.');
      return;
    }
    if (!/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
      setLocalError('Modpas la dwe gen omwen yon lèt majiskil ak yon chif.');
      return;
    }

    setIsSubmitting(true);
    await changePassword(newPassword);
    setIsSubmitting(false);
  };

  const displayError = localError || error;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: '#0a0a1a' }}
    >
      <YStack flex={1} justifyContent="center" alignItems="center" padding="$6">
        {/* Header */}
        <YStack alignItems="center" marginBottom="$6">
          <YStack
            width={70}
            height={70}
            borderRadius={35}
            backgroundColor="#f39c1222"
            alignItems="center"
            justifyContent="center"
            marginBottom="$3"
          >
            <Ionicons name="lock-closed" size={32} color="#f39c12" />
          </YStack>
          <H2 color="white" textAlign="center">Chanje Modpas</H2>
          <Paragraph color="#8888aa" textAlign="center" marginTop="$1">
            {userProfile?.firstName
              ? `${userProfile.firstName}, chwazi yon modpas solid pou kont ou`
              : 'Chwazi yon nouvo modpas pou ranplase sa tanporè a'}
          </Paragraph>
        </YStack>

        {/* Form Card */}
        <Card
          bordered
          elevate
          padding="$5"
          width="100%"
          maxWidth={400}
          backgroundColor="#1a1a2e"
          borderRadius="$4"
        >
          {displayError && (
            <YStack
              backgroundColor="#e74c3c22"
              borderRadius="$3"
              padding="$3"
              marginBottom="$4"
              borderWidth={1}
              borderColor="#e74c3c44"
            >
              <Text color="#e74c3c" fontSize={13}>{displayError}</Text>
            </YStack>
          )}

          {/* New Password */}
          <Text color="#aaa" fontSize={12} marginBottom="$1" fontWeight="600">NOUVO MODPAS</Text>
          <Input
            value={newPassword}
            onChangeText={(t) => { setNewPassword(t); setLocalError(''); clearError(); }}
            placeholder="Omwen 8 karaktè"
            placeholderTextColor="#555"
            backgroundColor="#0f0f20"
            borderColor="#333"
            color="white"
            fontSize={15}
            marginBottom="$4"
            secureTextEntry={!showPassword}
            editable={!isSubmitting}
          />

          {/* Confirm Password */}
          <Text color="#aaa" fontSize={12} marginBottom="$1" fontWeight="600">KONFIME MODPAS</Text>
          <Input
            value={confirmPassword}
            onChangeText={(t) => { setConfirmPassword(t); setLocalError(''); clearError(); }}
            placeholder="Repete modpas la"
            placeholderTextColor="#555"
            backgroundColor="#0f0f20"
            borderColor="#333"
            color="white"
            fontSize={15}
            marginBottom="$3"
            secureTextEntry={!showPassword}
            editable={!isSubmitting}
          />

          {/* Show password toggle */}
          <Button
            backgroundColor="transparent"
            padding="$1"
            marginBottom="$4"
            onPress={() => setShowPassword(!showPassword)}
            alignSelf="flex-start"
          >
            <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={16} color="#666" />
            <Text color="#666" fontSize={12} marginLeft="$1">
              {showPassword ? 'Kache modpas' : 'Montre modpas'}
            </Text>
          </Button>

          {/* Password requirements */}
          <YStack marginBottom="$4" gap="$1">
            <PasswordRule met={newPassword.length >= 8} text="Omwen 8 karaktè" />
            <PasswordRule met={/[A-Z]/.test(newPassword)} text="Omwen yon lèt majiskil (A-Z)" />
            <PasswordRule met={/[0-9]/.test(newPassword)} text="Omwen yon chif (0-9)" />
            <PasswordRule met={newPassword === confirmPassword && newPassword.length > 0} text="Modpas yo matche" />
          </YStack>

          {/* Submit */}
          <Button
            backgroundColor="#f39c12"
            color="white"
            fontWeight="bold"
            fontSize={16}
            height={50}
            borderRadius="$3"
            onPress={handleSubmit}
            disabled={isSubmitting || !newPassword || !confirmPassword}
            opacity={isSubmitting || !newPassword || !confirmPassword ? 0.6 : 1}
            pressStyle={{ backgroundColor: '#e67e22' }}
          >
            {isSubmitting ? <Spinner color="white" /> : 'Chanje Modpas'}
          </Button>
        </Card>

        {/* Step indicator */}
        <YStack marginTop="$4" alignItems="center">
          <Text color="#555" fontSize={12}>Etap 2 sou 2</Text>
        </YStack>
      </YStack>
    </KeyboardAvoidingView>
  );
}

function PasswordRule({ met, text }: { met: boolean; text: string }) {
  return (
    <Text fontSize={11} color={met ? '#27ae60' : '#666'}>
      <Ionicons name={met ? 'checkmark-circle' : 'ellipse-outline'} size={12} color={met ? '#27ae60' : '#666'} />
      {'  '}{text}
    </Text>
  );
}
