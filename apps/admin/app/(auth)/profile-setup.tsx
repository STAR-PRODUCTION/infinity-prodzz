// ============================================================
// APT Admin - Profile Setup Screen
// Dezyèm etap: antre enfòmasyon pèsonèl
// ============================================================

import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { YStack, Text, Input, Button, Card, Spinner, H2, Paragraph } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/contexts/AuthContext';

export default function ProfileSetupScreen() {
  const { completeProfile, error, clearError, userProfile } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!firstName.trim() || !lastName.trim()) return;
    setIsSubmitting(true);
    await completeProfile(firstName.trim(), lastName.trim(), phone.trim());
    setIsSubmitting(false);
  };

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
            backgroundColor="#3498db22"
            alignItems="center"
            justifyContent="center"
            marginBottom="$3"
          >
            <Ionicons name="person-add" size={32} color="#3498db" />
          </YStack>
          <H2 color="white" textAlign="center">Byenvini!</H2>
          <Paragraph color="#8888aa" textAlign="center" marginTop="$1">
            Antre enfòmasyon pèsonèl ou pou kòmanse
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

          {/* First Name */}
          <Text color="#aaa" fontSize={12} marginBottom="$1" fontWeight="600">PRENON *</Text>
          <Input
            value={firstName}
            onChangeText={(t) => { setFirstName(t); clearError(); }}
            placeholder="Ex: Jean"
            placeholderTextColor="#555"
            backgroundColor="#0f0f20"
            borderColor="#333"
            color="white"
            fontSize={15}
            marginBottom="$4"
            editable={!isSubmitting}
          />

          {/* Last Name */}
          <Text color="#aaa" fontSize={12} marginBottom="$1" fontWeight="600">NON *</Text>
          <Input
            value={lastName}
            onChangeText={(t) => { setLastName(t); clearError(); }}
            placeholder="Ex: Pierre"
            placeholderTextColor="#555"
            backgroundColor="#0f0f20"
            borderColor="#333"
            color="white"
            fontSize={15}
            marginBottom="$4"
            editable={!isSubmitting}
          />

          {/* Phone */}
          <Text color="#aaa" fontSize={12} marginBottom="$1" fontWeight="600">TELEFÒN</Text>
          <Input
            value={phone}
            onChangeText={(t) => { setPhone(t); clearError(); }}
            placeholder="Ex: +509 3456 7890"
            placeholderTextColor="#555"
            backgroundColor="#0f0f20"
            borderColor="#333"
            color="white"
            fontSize={15}
            marginBottom="$5"
            keyboardType="phone-pad"
            editable={!isSubmitting}
          />

          {/* Submit */}
          <Button
            backgroundColor="#3498db"
            color="white"
            fontWeight="bold"
            fontSize={16}
            height={50}
            borderRadius="$3"
            onPress={handleSubmit}
            disabled={isSubmitting || !firstName.trim() || !lastName.trim()}
            opacity={isSubmitting || !firstName.trim() || !lastName.trim() ? 0.6 : 1}
            pressStyle={{ backgroundColor: '#2980b9' }}
          >
            {isSubmitting ? <Spinner color="white" /> : 'Kontinye'}
          </Button>
        </Card>

        {/* Step indicator */}
        <YStack marginTop="$4" alignItems="center">
          <Text color="#555" fontSize={12}>Etap 1 sou 2</Text>
        </YStack>
      </YStack>
    </KeyboardAvoidingView>
  );
}
