import { Redirect } from 'expo-router';

export default function Index() {
  // Root index redirects to auth. The _layout.tsx will handle
  // routing to (main)/ if the user is already authenticated.
  return <Redirect href="/(auth)/login" />;
}
