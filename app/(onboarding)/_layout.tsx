import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function Onboarding() {
  return (

    <>
        <Stack screenOptions={{headerShown: true}}>
          <Stack.Screen
            name="signup" 
            options={{ 
              title: 'Sign Up'
            }} 
          />
          <Stack.Screen
            name="login"
            options={{ title: 'login' }} 
          />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />

    </>
  );
}
