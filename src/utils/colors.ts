/**
 * App color tokens. Feature-specific palettes live under `colors.finance`
 * (also exported as `financeColors` for convenience).
 */
export const colors = {
  lightGray: '#E4E4E7',
  offWhite: '#FAFAFA',
  white: '#FFFFFF',
  black: '#000000',
  shadow: '#000000',
  desaturatedBlue: '#232323',
  darkGray: '#666666',
  mediumOrange: '#FF6813',
  finance: {
    primary: '#FF7A00',
    primaryDark: '#E56D00',
    peach: '#FFF5EE',
    background: '#FFFFFF',
    surface: '#F9F9F9',
    border: '#E8E8E8',
    text: '#111111',
    textSecondary: '#8E8E93',
    textMuted: '#AEAEB2',
    cardGradientStart: '#FF8A3D',
    cardGradientEnd: '#FF6B00',
    chipGold: '#E8C547',
    positive: '#34C759',
    outgoingTint: 'rgba(255, 122, 0, 0.15)',
    incomingTint: 'rgba(52, 199, 89, 0.15)',
    tabBarShadow: 'rgba(0,0,0,0.06)',
    currencyPillBackground: '#1C1C1E',
    cardBrandOnGradient: 'rgba(255,255,255,0.95)',
    prepaidLabelOnGradient: 'rgba(255,255,255,0.9)',
    cardExpiryOnGradient: 'rgba(255,255,255,0.75)',
    cardNameOnGradient: 'rgba(255,255,255,0.95)',
  },
} as const;

/** Same object as `colors.finance`; useful for finance screens and components. */
export const financeColors = colors.finance;

export const getColorVariant = (color: string, shade: string) => `${color}${shade}`;
