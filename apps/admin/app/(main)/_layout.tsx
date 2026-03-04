import { Stack } from 'expo-router';

export default function MainLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#1a1a2e' },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: 'bold' },
        contentStyle: { backgroundColor: '#0a0a1a' },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: 'APT Admin', headerBackVisible: false }}
      />
      <Stack.Screen
        name="add-business"
        options={{ title: 'Ajoute Biznis', presentation: 'modal' }}
      />
      <Stack.Screen
        name="business/[id]"
        options={{ title: 'Detay Biznis' }}
      />
    </Stack>
  );
}
