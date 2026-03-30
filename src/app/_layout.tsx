import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import {
  SpaceGrotesk_400Regular,
  SpaceGrotesk_500Medium,
  SpaceGrotesk_600SemiBold,
  SpaceGrotesk_700Bold,
} from '@expo-google-fonts/space-grotesk';
import { useFonts } from 'expo-font';
import { Tabs } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect } from 'react';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { MainTabBar } from '@/components/navigation/MainTabBar';
import { strings } from '@/utils/strings';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const [fontsLoaded, fontError] = useFonts({
    'Inter-Regular': Inter_400Regular,
    'Inter-Medium': Inter_500Medium,
    'Inter-SemiBold': Inter_600SemiBold,
    'Inter-Bold': Inter_700Bold,
    'SpaceGrotesk-Regular': SpaceGrotesk_400Regular,
    'SpaceGrotesk-Medium': SpaceGrotesk_500Medium,
    'SpaceGrotesk-SemiBold': SpaceGrotesk_600SemiBold,
    'SpaceGrotesk-Bold': SpaceGrotesk_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <>
      <AnimatedSplashOverlay />
      <Tabs
        tabBar={(props) => <MainTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
        }}>
        <Tabs.Screen
          name="index"
          options={{ title: strings.tabs.home, tabBarLabel: strings.tabs.home }}
        />
        <Tabs.Screen
          name="calculator"
          options={{ title: strings.tabs.calculator, tabBarLabel: strings.tabs.calculator }}
        />
        <Tabs.Screen
          name="transfer"
          options={{ title: strings.tabs.transfer, tabBarLabel: strings.tabs.transfer }}
        />
        <Tabs.Screen
          name="cards"
          options={{ title: strings.tabs.cards, tabBarLabel: strings.tabs.cards }}
        />
        <Tabs.Screen
          name="profile"
          options={{ title: strings.tabs.profile, tabBarLabel: strings.tabs.profile }}
        />
      </Tabs>
    </>
  );
}
