import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import React from 'react';
import { StyleSheet } from 'react-native';
import { HomeDashboard } from '@/components/finance/HomeDashboard';
import { ScreenRootWrapper } from '@/components/organisms';
import { financeColors } from '@/utils/colors';
import { PrimaryHeader } from '@/components/molecules';

export default function HomeScreen() {
  const tabBarHeight = useBottomTabBarHeight();

  return (
    <ScreenRootWrapper
      Header={() => <PrimaryHeader />}
      enableScroll
      safeAreaStyle={styles.safeArea}
      style={styles.screenRoot}
      headerWrapperStyle={styles.headerSlot}
      contentContainerStyle={[
        styles.scrollContent,
        { paddingBottom: tabBarHeight + 16 },
      ]}
      statusBarbackgroundColor={financeColors.background}
      statusBarStyle="dark-content">
      <HomeDashboard />
    </ScreenRootWrapper>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: financeColors.background,
  },
  screenRoot: {
    backgroundColor: financeColors.background,
    paddingHorizontal: 0,
  },
  headerSlot: {
    paddingVertical: 0,
  },
  scrollContent: {
    alignItems: 'stretch',
    justifyContent: 'flex-start',
    flexGrow: 1,
    width: '100%',
  },
});
