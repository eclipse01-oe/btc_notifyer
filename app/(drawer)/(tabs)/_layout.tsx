import { DrawerToggleButton } from '@react-navigation/drawer';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false,
      headerLeft: ()=> <DrawerToggleButton/>
    }}>
      <Tabs.Screen name="home" options={{ title: 'simple notifier' }} />
      <Tabs.Screen name="home2" options={{ title: 'deep notifier' }} />
      <Tabs.Screen name="+not-found" /> 
    </Tabs>
  );
}
