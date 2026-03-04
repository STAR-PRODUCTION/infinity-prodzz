import { TamaguiProvider } from 'tamagui';
import { StatusBar } from 'expo-status-bar';
import { Slot } from 'expo-router';
import config from '../tamagui.config';
import { AuthProvider } from '../src/contexts/AuthContext';

export default function RootLayout() {
  return (
    <TamaguiProvider config={config}>
      <StatusBar style="light" />
      <AuthProvider>
        <Slot />
      </AuthProvider>
    </TamaguiProvider>
  );
}
