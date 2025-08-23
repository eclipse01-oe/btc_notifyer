import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <SafeAreaView style={{ 
      flex: 1,
      margin: 0,
      height: 0,
    }}>
        <Stack>
          <Stack.Screen 
            name="index" 
            options={{ headerShown: false }}
          />

           <Stack.Screen 
            name="(onboarding)" 
            options={{ headerShown: false}}
          />

          <Stack.Screen 
            name="(drawer)" 
            options={{ headerShown: false }}
          />
        </Stack>

      
        <StatusBar style="auto" />
    </SafeAreaView>
  );
}
