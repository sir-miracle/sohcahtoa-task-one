import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Modal, Platform, Pressable, StyleSheet, View } from 'react-native';
import { FinanceRadii } from '@/constants/financeTheme';
import { colors, financeColors, getColorVariant } from '@/utils/colors';
import { strings } from '@/utils/strings';

import { CustomText } from '../atoms';

export type HomeDisplayCurrency = 'USD' | 'NGN';

export const HOME_CURRENCIES: {
  id: HomeDisplayCurrency;
  flag: string;
  code: string;
  labelKey: 'currencyUsdLabel' | 'currencyNgnLabel';
  symbol: string;
}[] = [
    { id: 'USD', flag: '🇺🇸', code: 'USD', labelKey: 'currencyUsdLabel', symbol: '$' },
    { id: 'NGN', flag: '🇳🇬', code: 'NGN', labelKey: 'currencyNgnLabel', symbol: '₦' },
  ];

function formatMoney(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatBalanceAmount(n: number, currency: HomeDisplayCurrency) {
  if (currency === 'USD') return formatMoney(n);
  return new Intl.NumberFormat('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

type CurrencyPickerModalProps = {
  visible: boolean;
  onClose: () => void;
  selectedCurrency: HomeDisplayCurrency;
  onSelectCurrency: (currency: HomeDisplayCurrency) => void;
};

export function CurrencyPickerModal({
  visible,
  onClose,
  selectedCurrency,
  onSelectCurrency,
}: CurrencyPickerModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.root}>
        <Pressable
          style={styles.backdrop}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel={strings.a11y.modalClose}
        />
        <View style={styles.card}>
          <CustomText style={styles.title}>{strings.home.currencyModalTitle}</CustomText>
          {HOME_CURRENCIES.map((c) => {
            const selected = c.id === selectedCurrency;
            return (
              <Pressable
                key={c.id}
                onPress={() => {
                  onSelectCurrency(c.id);
                  onClose();
                }}
                style={[styles.row, selected && styles.rowSelected]}
                accessibilityRole="button"
                accessibilityState={{ selected }}>
                <CustomText style={styles.flag}>{c.flag}</CustomText>
                <View style={styles.rowText}>
                  <CustomText style={styles.label}>{strings.home[c.labelKey]}</CustomText>
                  <CustomText style={styles.code}>{c.code}</CustomText>
                </View>
                {selected ? (
                  <Ionicons name="checkmark-circle" size={22} color={financeColors.primary} />
                ) : (
                  <View style={styles.checkPlaceholder} />
                )}
              </Pressable>
            );
          })}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: getColorVariant(colors.black, '45'),
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: financeColors.background,
    borderRadius: FinanceRadii.xl,
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: financeColors.border,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 24,
      },
      android: { elevation: 8 },
      default: {},
    }),
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: financeColors.text,
    marginBottom: 14,
    paddingHorizontal: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: FinanceRadii.md,
    borderWidth: 1,
    borderColor: financeColors.border,
    backgroundColor: financeColors.surface,
    marginBottom: 10,
  },
  rowSelected: {
    borderColor: financeColors.primary,
    backgroundColor: financeColors.peach,
  },
  flag: {
    fontSize: 28,
    marginRight: 12,
  },
  rowText: {
    flex: 1,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: financeColors.text,
  },
  code: {
    fontSize: 12,
    fontWeight: '500',
    color: financeColors.textSecondary,
    marginTop: 2,
  },
  checkPlaceholder: {
    width: 22,
    height: 22,
  },
});
