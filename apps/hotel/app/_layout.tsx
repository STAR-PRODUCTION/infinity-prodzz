import { TamaguiProvider } from 'tamagui';
import { StatusBar } from 'expo-status-bar';
import { Slot } from 'expo-router';
import config from '../tamagui.config';
import { HotelProvider } from '../src/contexts/HotelContext';

export default function RootLayout() {
  return (
    <TamaguiProvider config={config}>
      <HotelProvider>
        <StatusBar style="light" />
        <Slot />
      </HotelProvider>
    </TamaguiProvider>
  );
}
