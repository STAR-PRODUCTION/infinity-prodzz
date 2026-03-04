import { useEffect } from 'react';
import { TamaguiProvider } from 'tamagui';
import { StatusBar } from 'expo-status-bar';
import { Slot, useRouter, useSegments } from 'expo-router';
import { YStack, Text, Spinner } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import config from '../tamagui.config';
import { AuthProvider, useAuth } from '../src/contexts/AuthContext';

function RootLayoutNav() {
  const { authState } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (authState === 'loading') return;

    const inAuthGroup = segments[0] === '(auth)';
    const inMainGroup = segments[0] === '(main)';

    if (authState === 'unauthenticated') {
      if (!inAuthGroup) router.replace('/(auth)/login');
    } else if (authState === 'profile_incomplete') {
      router.replace('/(auth)/profile-setup');
    } else if (authState === 'password_change_required') {
      router.replace('/(auth)/change-password');
    } else if (authState === 'authenticated') {
      if (!inMainGroup) router.replace('/(main)');
    }
  }, [authState]);

  if (authState === 'loading') {
    return (
      <YStack flex={1} alignItems="center" justifyContent="center" backgroundColor="#0a0a1a">
        <YStack
          width={80}
          height={80}
          borderRadius={20}
          backgroundColor="#e9456022"
          alignItems="center"
          justifyContent="center"
          marginBottom="$4"
        >
          <Ionicons name="storefront" size={36} color="#e94560" />
        </YStack>
        <Text color="white" fontSize={20} fontWeight="bold" marginBottom="$2">
          APT Admin
        </Text>
        <Spinner size="large" color="#e94560" />
        <Text color="#888" fontSize={12} marginTop="$3">
          Chajman...
        </Text>
      </YStack>
    );
  }

  return <Slot />;
}

export default function RootLayout() {
  return (
    <TamaguiProvider config={config}>
      <StatusBar style="light" />
      <AuthProvider>
        <RootLayoutNav />
      </AuthProvider>
    </TamaguiProvider>
  );
}
