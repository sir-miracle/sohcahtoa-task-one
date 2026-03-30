import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import React from 'react';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ScreenRootWrapper } from '@/components/organisms';
import { financeColors } from '@/utils/colors';
import { strings } from '@/utils/strings';

export default function CalculatorScreen() {
  const tabBarHeight = useBottomTabBarHeight();

  return (
    <ScreenRootWrapper
      enableScroll={false}
      safeAreaStyle={styles.safeArea}
      style={styles.screenRoot}
      headerWrapperStyle={styles.headerSlot}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: tabBarHeight + 24 },
      ]}
      statusBarbackgroundColor={financeColors.background}
      statusBarStyle="dark-content">
      <ThemedText type="subtitle">{strings.screens.calculatorTitle}</ThemedText>
      <ThemedText style={styles.sub} themeColor="textSecondary">
        {strings.screens.calculatorSubtitle}
      </ThemedText>
    </ScreenRootWrapper>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: financeColors.background,
  },
  screenRoot: {
    backgroundColor: financeColors.background,
    paddingHorizontal: 24,
  },
  headerSlot: {
    paddingVertical: 0,
  },
  content: {
    paddingTop: 24,
    gap: 8,
    alignItems: 'stretch',
    flexGrow: 1,
    width: '100%',
  },
  sub: {
    marginTop: 4,
  },
});
