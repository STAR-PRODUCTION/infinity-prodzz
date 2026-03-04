import { TamaguiProvider } from 'tamagui';
import { StatusBar } from 'expo-status-bar';
import { Stack } from 'expo-router';
import config from '../tamagui.config';
import { OrderProvider } from '../src/contexts/OrderContext';

export default function RootLayout() {
  return (
    <TamaguiProvider config={config}>
      <OrderProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0a0a1a' } }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="menu" />
          <Stack.Screen name="cart" />
          <Stack.Screen name="tracking" />
        </Stack>
      </OrderProvider>
    </TamaguiProvider>
  );
}
