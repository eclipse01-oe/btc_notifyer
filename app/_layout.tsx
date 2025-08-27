import { ClerkProvider } from '@clerk/clerk-expo';
import { tokenCache } from '@clerk/clerk-expo/token-cache';
import { Poppins_400Regular } from '@expo-google-fonts/poppins';
import Constants from 'expo-constants';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';
import 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RootLayout() {
  const [loaded] = useFonts({
    Poppins_400Regular,
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  // Prefer env var (Expo will inline EXPO_PUBLIC_* on web). Fallback to app config.
  const publishableKey =
    process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY ||
    (Constants.expoConfig?.extra as any)?.clerkPublishableKey;

  if (!publishableKey) {
    console.warn('Missing Clerk publishable key. Set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in .env');
  }

  // Build props for ClerkProvider. On web, override Clerk JS URL to a public CDN
  // to avoid loading from the Clerk frontend API domain that may be blocked.
  const clerkProps: any = {
    publishableKey,
    tokenCache: Platform.OS !== 'web' ? tokenCache : undefined,
  };

  if (Platform.OS === 'web') {
    clerkProps.clerkJSUrl = 'https://cdn.jsdelivr.net/npm/@clerk/clerk-js@5/dist/clerk.browser.js';
  }

  return (
    <ClerkProvider {...clerkProps}>
      <SafeAreaView
        style={{
          flex: 1,
          margin: 0,
          height: 0,
        }}
      >
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />

          <Stack.Screen name="(onboarding)" options={{ headerShown: false }} />

          <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
        </Stack>
        <StatusBar style="auto" />
      </SafeAreaView>
    </ClerkProvider>
  );
}
