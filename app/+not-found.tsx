import { Link, Stack } from 'expo-router';
import { View, Text } from 'react-native';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        <Text style={{ fontSize: 18, marginBottom: 12 }}>This screen doesn&#39;t exist.</Text>
        <Link href="/" style={{ color: '#007AFF', fontWeight: '600' }}>
          <Text>Go to home screen!</Text>
        </Link>
      </View>
    </>
  );
}