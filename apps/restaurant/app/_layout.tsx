import { TamaguiProvider } from 'tamagui';
import { StatusBar } from 'expo-status-bar';
import { Slot } from 'expo-router';
import config from '../tamagui.config';

export default function RootLayout() {
  return (
    <TamaguiProvider config={config}>
      <StatusBar style="light" />
      <Slot />
    </TamaguiProvider>
  );
}
