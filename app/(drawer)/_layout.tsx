import * as React from 'react';
import { Drawer } from 'expo-router/drawer';

export default function DrawerLayout() {
  return (

    <Drawer>
      <Drawer.Screen name="(tabs)" options={{ drawerLabel: 'Home page', title: 'Home'}} />
      <Drawer.Screen name="profile" options={{ drawerLabel: 'Profile', title: 'Profile'}} />
      <Drawer.Screen name="settings" options={{ drawerLabel: 'Settings', title: 'Settings'}} />
      <Drawer.Screen name="+not-found" />
    </Drawer>
    )
}