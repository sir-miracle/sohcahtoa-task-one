import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { FinanceRadii } from '@/constants/financeTheme';
import { colors, financeColors } from '@/utils/colors';
import {
  homeFxFilters,
  homeTxFilters,
  strings,
  type HomeFxFilter,
  type HomeTxFilter,
} from '@/utils/strings';
import { formatDecimalAmount } from '@/utils/utilityFunctions';
import { fontsCatalogue } from '../../assets/fonts/fontsCatalogue';
import BuyFxIcon from '../../assets/svgs/buy_fx.svg';
import EyeClosed from '../../assets/svgs/eye_close.svg';
import EyeOpen from '../../assets/svgs/eye_open.svg';
import ReceiveMoneyIcon from '../../assets/svgs/receive_money.svg';
import SellFxIcon from '../../assets/svgs/sell_fx.svg';
import { CustomText } from '../atoms';
import {
  CurrencyPickerModal,
  HOME_CURRENCIES,
  type HomeDisplayCurrency,
} from './CurrencyPickerModal';
import QuickAction from './QuickAction';
import TransactionRow from './TransactionRow';
import { cardDetails, dummyTransactions, TransactionType } from './helpers';
import CardRenderComponent from './components/CardRenderComponent';

export function HomeDashboard() {
  const [fxFilter, setFxFilter] = useState<HomeFxFilter>(homeFxFilters[0]);
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [txFilter, setTxFilter] = useState<HomeTxFilter>(homeTxFilters[0]);
  const [displayCurrency, setDisplayCurrency] = useState<HomeDisplayCurrency>('USD');
  const [currencyModalVisible, setCurrencyModalVisible] = useState(false);

  const activeCurrencyMeta =
    HOME_CURRENCIES.find((c) => c.id === displayCurrency) ?? HOME_CURRENCIES[0];

  return (
    <View style={styles.topPad}>
      {/* FX chips */}
      <View style={styles.chipRow}>
        {homeFxFilters.map((label) => {
          const active = fxFilter === label;
          return (
            <Pressable
              key={label}
              onPress={() => setFxFilter(label)}
              style={[styles.chip, active && styles.chipActive]}>
              <CustomText style={[styles.chipText, active && styles.chipTextActive]}>{label}</CustomText>
            </Pressable>
          );
        })}
      </View>

      {/* Balance */}
      <View style={styles.balanceBlock}>
        <View style={styles.balanceLabelRow}>
          <CustomText style={styles.balanceLabel}>{strings.home.totalFxUnits}</CustomText>
          <Pressable onPress={() => setBalanceHidden((v) => !v)} hitSlop={8}>
            {balanceHidden ? <EyeClosed /> : <EyeOpen />}
          </Pressable>
        </View>
        <View style={styles.balanceRow}>
          <View style={styles.balanceLeft}>
            <View style={styles.dollarBadge}>
              <CustomText style={styles.dollarBadgeText}>{activeCurrencyMeta.symbol}</CustomText>
            </View>
            {balanceHidden ? (
              <CustomText style={styles.balanceMasked}>{strings.home.balanceMasked}</CustomText>
            ) : (
              <CustomText style={styles.balanceAmount}>
                {formatDecimalAmount(67048)?.split('.')[0]}
                <CustomText style={styles.balanceAmountDecimal}>.{formatDecimalAmount(67048)?.split('.')[1]}</CustomText>
              </CustomText>
            )}
          </View>
          <Pressable
            style={styles.currencyPill}
            onPress={() => setCurrencyModalVisible(true)}
            accessibilityRole="button"
            accessibilityLabel={strings.a11y.currencySelector}>
            <CustomText style={styles.flagEmoji}>{activeCurrencyMeta.flag}</CustomText>
            <CustomText style={styles.currencyText}>{activeCurrencyMeta.code}</CustomText>
            <Ionicons name="chevron-down" size={16} color={financeColors.background} />
          </Pressable>
        </View>
      </View>

      {/* Quick actions */}
      <View style={styles.quickRow}>
        <QuickAction mci={<BuyFxIcon />} label={strings.home.buyFx} onPress={() => { alert(strings.this_will_be_available_soon) }} />
        <QuickAction mci={<SellFxIcon />} label={strings.home.sellFx} onPress={() => { alert(strings.this_will_be_available_soon) }} />
        <QuickAction mci={<ReceiveMoneyIcon />} label={strings.home.receiveMoney} onPress={() => { alert(strings.this_will_be_available_soon) }} />
      </View>
      <View style={styles.divide} />
      {/* Cards */}
      <CustomText style={styles.sectionTitle}>{strings.home.cardsSection}</CustomText>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 5, justifyContent: 'center' }}
        style={{ flex: 1, backgroundColor: 'white' }}
        data={cardDetails}
        renderItem={({ item }) => (
          <CardRenderComponent item={item} />
        )}
        ListFooterComponent={() => (
          <Pressable style={styles.addCard} onPress={() => { Alert.alert(strings.this_will_be_available_soon) }}>
            <Ionicons name="add" size={30} color={colors.desaturatedBlue} />
          </Pressable>
        )}
      />

      {/* Transactions */}
      <View style={styles.txHeader}>
        <CustomText style={styles.sectionTitle}>{strings.home.recentTransactions}</CustomText>
        <Pressable style={styles.seeAll} onPress={() => { Alert.alert(strings.this_will_be_available_soon) }}>
          <CustomText style={styles.seeAllText}>{strings.home.seeAll}</CustomText>
        </Pressable>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.txChipRow}>
        {homeTxFilters.map((label) => {
          const active = txFilter === label;
          return (
            <Pressable
              key={label}
              onPress={() => setTxFilter(label)}
              style={[styles.txChip, active && styles.txChipActive]}>
              <CustomText style={[styles.txChipText, active && styles.txChipTextActive]}>{label}</CustomText>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.txList}>
        {dummyTransactions.map((tx) => (
          <TransactionRow
            title={tx.title}
            date={tx.date}
            amount={tx.amount}
            type={tx.type as TransactionType}
          />
        ))}
      </View>
      <CurrencyPickerModal
        visible={currencyModalVisible}
        onClose={() => setCurrencyModalVisible(false)}
        selectedCurrency={displayCurrency}
        onSelectCurrency={setDisplayCurrency}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  cardValidThruText: {
    color: '#FAFAFA',
    fontSize: 6,
    fontWeight: '400',
    lineHeight: 8,
  },
  cardValidThru: {
    color: '#FAFAFA',
    fontSize: 12,
    fontWeight: '400',
  },
  balanceAmountDecimal: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.desaturatedBlue,
    fontFamily: fontsCatalogue.SpaceGrotesk.bold,
    lineHeight: 20,
  },
  topPad: {
    width: '100%',
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: financeColors.surface,
    borderWidth: 1,
    borderColor: financeColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '700',
    color: financeColors.textSecondary,
  },
  headerTextCol: {
    flex: 1,
    marginLeft: 12,
  },
  greeting: {
    fontSize: 13,
    color: financeColors.textSecondary,
    marginBottom: 2,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: financeColors.text,
    letterSpacing: -0.3,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconBtn: {
    padding: 8,
  },
  notifDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: financeColors.primary,
    borderWidth: 1.5,
    borderColor: financeColors.background,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: FinanceRadii.pill,
    borderWidth: 1,
    borderColor: '#E4E4E7',
    backgroundColor: '#FAFAFA',
  },
  chipActive: {
    borderColor: '#F0CEBD',
    backgroundColor: '#FFF6F1',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.desaturatedBlue,
  },
  chipTextActive: {
    color: colors.mediumOrange,
    fontWeight: '400',
  },
  balanceBlock: {
    marginBottom: 25,
  },
  balanceLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  balanceLabel: {
    fontSize: 12,
    color: colors.desaturatedBlue,
    fontWeight: '400',
    fontFamily: fontsCatalogue.Inter.regular,
    lineHeight: 20,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balanceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
  },
  dollarBadge: {
    borderRadius: 14,
    backgroundColor: '#ECECEC',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    paddingVertical: 5,

  },
  dollarBadgeText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.desaturatedBlue,
  },
  balanceAmount: {
    fontSize: 30,
    fontWeight: '700',
    color: colors.desaturatedBlue,
    lineHeight: 34,
    fontFamily: fontsCatalogue.SpaceGrotesk.bold,
  },
  balanceMasked: {
    fontSize: 28,
    fontWeight: '700',
    color: financeColors.text,
    letterSpacing: 4,
    fontFamily: fontsCatalogue.SpaceGrotesk.bold,
  },
  currencyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.desaturatedBlue,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  flagEmoji: {
    fontSize: 16,
  },
  currencyText: {
    color: financeColors.background,
    fontSize: 14,
    fontWeight: '600',
  },
  quickRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 20,
    width: '100%',
  },
  divide: {
    width: '100%',
    height: 1,
    backgroundColor: '#E4E4E7',
    marginBottom: 28,
    alignSelf: 'center',
    marginLeft: "auto",
    marginRight: "auto",
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.desaturatedBlue,
    marginBottom: 12,
    fontFamily: fontsCatalogue.Inter.regular,
  },
  addCard: {
    width: 58,
    height: 140,
    borderRadius: 20,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.desaturatedBlue,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
    marginBottom: 10,
  },
  txHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    marginTop: 15
  },
  seeAll: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#E4E4E7'
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.desaturatedBlue,
    fontFamily: fontsCatalogue.Inter.semiBold,
  },
  txChipRow: {
    gap: 8,
    paddingBottom: 14,
  },
  txChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E4E4E7',
    backgroundColor: '#FAFAFA',
  },
  txChipActive: {
    borderColor: '#F0CEBD',
    backgroundColor: '#FFF6F1',
  },
  txChipText: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.desaturatedBlue,
  },
  txChipTextActive: {
    color: '#FF6813',
    fontWeight: '600',
  },
  txList: {
    gap: 10,
    marginBottom: 8,
    backgroundColor: '#F1F1F1',
    borderRadius: 20
  },
});
