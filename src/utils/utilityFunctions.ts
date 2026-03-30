import { Dimensions } from 'react-native';

const dimensions = Dimensions.get('window');
export const height = dimensions.height;
export const width = dimensions.width;

export const getInitials = (firstName?: string, lastName?: string, username?: string) => {
    if (!firstName && !lastName) return username?.charAt(0)?.toUpperCase() ?? '';
    return (firstName?.charAt(0)?.toUpperCase() ?? '') + (lastName?.charAt(0)?.toUpperCase() ?? '');
}

export const formatDecimalAmount = (
    amount: string | number | undefined,
    digits = 2,
    canReturnEmpty: boolean = false,
) => {
    if (amount == null || amount == undefined) return digits == 2 ? '0.00' : '0.0000'
    if (isNaN(Number(amount)) && canReturnEmpty) return ''
    const _amount = Number(Number(amount)?.toFixed(digits))
    var formatter = new Intl.NumberFormat('en-US', {
        style: 'decimal',
        minimumFractionDigits: digits,
    })

    return formatter.format(_amount)
}
