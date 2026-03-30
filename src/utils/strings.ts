/** User-facing copy for the finance app UI. */
export const strings = {
  this_will_be_available_soon: 'This will be available soon',
  tabs: {
    home: 'Home',
    calculator: 'Calculator',
    transfer: 'Transfer',
    cards: 'Cards',
    profile: 'Profile',
  },
  greetings: {
    morning: 'Good morning ☀️',
    afternoon: 'Good afternoon ✨',
    evening: 'Good evening ✨',
  },
  user: {
    fullName: 'Emmanuel Israel',
    initials: 'EI',
  },
  a11y: {
    profile: 'Profile',
    search: 'Search',
    notifications: 'Notifications',
    addCard: 'Add card',
    currencySelector: 'Choose display currency',
    modalClose: 'Close',
  },
  home: {
    totalFxUnits: 'Total FX units',
    currencyCode: 'USD',
    currencyFlag: '🇺🇸',
    dollarSymbol: '$',
    balanceMasked: '••••••',
    buyFx: 'Buy FX',
    sellFx: 'Sell FX',
    receiveMoney: 'Receive money',
    cardsSection: 'Cards',
    cardBrand: 'VISA',
    prepaidCard: 'Prepaid card',
    cardNumberMasked: '•••• 7093',
    cardValidThru: 'VALID THRU 08/27',
    cardBalanceSample: '$3,048.00',
    recentTransactions: 'Recent transactions',
    seeAll: 'See all',
    txToRuthTitle: 'Transfer to Ruth',
    txToRuthDate: 'Fri, Apr 18, 2025',
    txToRuthAmount: '-$7.64',
    txFromTobiTitle: 'Transfer from Tobi',
    txFromTobiDate: 'Sat, Mar 2, 2025',
    txFromTobiAmount: '$3.00',
    currencyModalTitle: 'Display currency',
    currencyUsdLabel: 'US Dollar',
    currencyNgnLabel: 'Nigerian Naira',
  },
  screens: {
    calculatorTitle: 'Calculator',
    calculatorSubtitle: 'FX calculator coming soon.',
    transferTitle: 'Transfer',
    transferSubtitle: 'Send or swap FX from here.',
    cardsTitle: 'Cards',
    cardsSubtitle: 'Manage your prepaid and linked cards.',
    profileTitle: 'Profile',
    profileSubtitle: 'Account settings and verification.',
  },
} as const;

export const homeFxFilters = ['FX bought', 'FX sold', 'Others'] as const;
export type HomeFxFilter = (typeof homeFxFilters)[number];

export const homeTxFilters = ['All', 'FX', 'Card', 'PTA', 'BTA', 'Medicals'] as const;
export type HomeTxFilter = (typeof homeTxFilters)[number];

export function greetingForHour(h: number): string {
  if (h < 12) return strings.greetings.morning;
  if (h < 17) return strings.greetings.afternoon;
  return strings.greetings.evening;
}
