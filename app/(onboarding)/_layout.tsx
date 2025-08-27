import { StatusBar } from 'expo-status-bar';
import { Redirect, Stack } from 'expo-router'
import { useAuth } from '@clerk/clerk-expo'



export default function Onboarding() {
  const { isSignedIn } = useAuth()
    if (isSignedIn) {
    return <Redirect href={'../(drawer)/(tabs)/home'} />
  }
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
