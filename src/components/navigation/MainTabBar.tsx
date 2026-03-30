import { Ionicons } from '@expo/vector-icons';
import { BottomTabBarHeightCallbackContext } from '@react-navigation/bottom-tabs';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React, { useContext } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
} from 'react-native';

import { colors, financeColors } from '@/utils/colors';
import { strings } from '@/utils/strings';
import HomeIcon from '../../assets/svgs/bt_home.svg'
import CalculatorIcon from '../../assets/svgs/bt_calculator.svg'
import CardsIcon from '../../assets/svgs/bt_card.svg'
import RepeatIcon from '../../assets/svgs/bt_repeat.svg'

const PRIMARY = financeColors.primary;
const CENTER_SIZE = 44;
const CENTER_OFFSET = 22;

function TabLabel({ focused, children }: { focused: boolean; children: string }) {
  return (
    <Text style={[styles.label, focused && styles.labelFocused]} numberOfLines={1}>
      {children}
    </Text>
  );
}

function ProfileTabIcon({ focused }: { focused: boolean }) {
  return (
    <View style={[styles.profileOuter, focused && styles.profileOuterFocused]}>
      <Text style={[styles.profileInitials, focused && styles.profileInitialsFocused]}>
        {strings.user.initials}
      </Text>
    </View>
  );
}

export function MainTabBar({ state, descriptors, navigation, insets }: BottomTabBarProps) {
  const onHeightChange = useContext(BottomTabBarHeightCallbackContext);

  const onLayout = (e: LayoutChangeEvent) => {
    onHeightChange?.(e.nativeEvent.layout.height);
  };

  const barPaddingBottom = Math.max(insets.bottom, 8);
  const innerHeight = 52;

  return (
    <View style={styles.shadowWrap} onLayout={onLayout}>
      <View style={[styles.bar, { paddingBottom: barPaddingBottom }]}>
        <View style={[styles.row, { minHeight: innerHeight }]}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const label =
              options.tabBarLabel !== undefined
                ? String(options.tabBarLabel)
                : options.title ?? route.name;

            const isFocused = state.index === index;
            const isCenter = route.name === 'transfer';

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name, route.params);
              }
            };

            if (isCenter) {
              return (
                <View key={route.key} style={styles.centerSlot}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected: isFocused }}
                    accessibilityLabel={label}
                    onPress={onPress}
                    style={({ pressed }) => [
                      styles.centerButton,
                      pressed && styles.centerButtonPressed,
                      isFocused && styles.centerButtonFocused,
                    ]}>
                    <RepeatIcon />
                  </Pressable>
                </View>
              );
            }

            let icon: React.ReactNode;
            if (route.name === 'index') {
              icon = (<HomeIcon color={isFocused ? '#FF6813' : '#666666'} />
              );
            } else if (route.name === 'calculator') {
              icon = (
                <CalculatorIcon color={isFocused ? '#FF6813' : '#666666'} />
              );
            } else if (route.name === 'cards') {
              icon = (
                <View>
                  <CardsIcon color={isFocused ? '#FF6813' : '#666666'} />
                  <View style={styles.cardBadge} />
                </View>
              );
            } else if (route.name === 'profile') {
              icon = <ProfileTabIcon focused={isFocused} />;
            } else {
              icon = (
                <Ionicons name="ellipse-outline" size={22} color={financeColors.textSecondary} />
              );
            }

            return (
              <Pressable
                key={route.key}
                accessibilityRole="button"
                accessibilityState={{ selected: isFocused }}
                accessibilityLabel={label}
                onPress={onPress}
                style={styles.sideTab}>
                {icon}
                <TabLabel focused={isFocused}>{label}</TabLabel>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadowWrap: {
    backgroundColor: financeColors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: financeColors.border,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: { elevation: 12 },
      default: {},
    }),
  },
  bar: {
    backgroundColor: financeColors.background,
    paddingTop: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  sideTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 2,
    gap: 4,
    minWidth: 0,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    color: financeColors.textSecondary,
    letterSpacing: -0.1,
  },
  labelFocused: {
    color: PRIMARY,
    fontWeight: '600',
  },
  centerSlot: {
    width: CENTER_SIZE,
    alignItems: 'center',
    marginTop: -CENTER_OFFSET,
    marginHorizontal: 2,
  },
  centerButton: {
    width: CENTER_SIZE,
    height: CENTER_SIZE,
    borderRadius: CENTER_SIZE / 2,
    backgroundColor: '#FFF6F1',
    borderWidth: 1,
    borderColor: '#F2EAE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerButtonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  centerButtonFocused: {
    borderWidth: 2.5,
  },
  cardBadge: {
    position: 'absolute',
    top: -1,
    right: -4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: PRIMARY,
    borderWidth: 1.5,
    borderColor: financeColors.background,
  },
  profileOuter: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: financeColors.surface,
    borderWidth: 1.5,
    borderColor: financeColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileOuterFocused: {
    borderColor: PRIMARY,
  },
  profileInitials: {
    fontSize: 9,
    fontWeight: '700',
    color: financeColors.textSecondary,
  },
  profileInitialsFocused: {
    color: PRIMARY,
  },
});
