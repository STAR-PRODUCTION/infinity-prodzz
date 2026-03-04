// ============================================================
// APT Cashier - Root Index
// Dirije itilizatè a sou baz eta otantifikasyon
// ============================================================

import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { YStack, Text } from 'tamagui';
import { ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../src/contexts/AuthContext';

export default function IndexScreen() {
  const router = useRouter();
  const { authState } = useAuth();

  useEffect(() => {
    // Wait a tick to ensure navigation is ready
    const timeout = setTimeout(() => {
      switch (authState) {
        case 'authenticated':
          router.replace('/(main)');
          break;
        case 'unauthenticated':
          router.replace('/(auth)/login');
          break;
        case 'invitation_check':
        case 'select_business':
          router.replace('/(auth)/select-business');
          break;
        case 'create_password':
          router.replace('/(auth)/create-password');
          break;
        // 'loading' — stay on splash
        default:
          break;
      }
    }, 100);

    return () => clearTimeout(timeout);
  }, [authState]);

  return (
    <YStack flex={1} alignItems="center" justifyContent="center" backgroundColor="#0a0a1a">
      <Ionicons name="cash-outline" size={44} color="#e94560" style={{ marginBottom: 16 }} />
      <Text color="#e94560" fontSize={24} fontWeight="bold">APT Kesye</Text>
      <Text color="#888" fontSize={13} marginTop="$2">Chajman...</Text>
      <ActivityIndicator color="#e94560" style={{ marginTop: 20 }} size="large" />
    </YStack>
  );
}
