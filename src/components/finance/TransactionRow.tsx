import { StyleSheet, View } from 'react-native'
import React from 'react'
import { colors } from '@/utils/colors';
import { CustomText } from '../atoms';
import { fontsCatalogue } from '../../assets/fonts/fontsCatalogue';
import IncomingIcon from '../../assets/svgs/export_in.svg'
import OutgoingIcon from '../../assets/svgs/export_out.svg'
import InternalIcon from '../../assets/svgs/export_repeat.svg'
import { TransactionType } from './helpers';

const TransactionRow = ({
    title,
    date,
    amount,
    type,
}: {
    title: string;
    date: string;
    amount: string;
    type: TransactionType;
}) => {
    return (
        <View style={styles.txItem}>
            <View style={[styles.txIconCircle,
            type == 'outgoing' && { backgroundColor: '#FFF6F1' },
            type == 'incoming' && { backgroundColor: '#E7EBE5' },
            ]}>
                {type == 'incoming' && <IncomingIcon />}
                {type == 'outgoing' && <OutgoingIcon />}
                {type == 'internal' && <InternalIcon />}
            </View>
            <View style={styles.txMid}>
                <CustomText style={styles.txTitle}>{title}</CustomText>
                <CustomText style={styles.txDate}>{date}</CustomText>
            </View>
            <CustomText style={[styles.txAmount, type == 'incoming' && { color: '#2F7D01' }]}>{amount}</CustomText>
        </View>
    )
}

export default TransactionRow

const styles = StyleSheet.create({
    txItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 14,
        borderRadius: 20,
    },
    txIconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.white,
    },
    txMid: {
        flex: 1,
        marginLeft: 12,
    },
    txTitle: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.desaturatedBlue,
        fontFamily: fontsCatalogue.Inter.medium,
    },
    txDate: {
        fontSize: 12,
        color: '#666666',
        fontFamily: fontsCatalogue.Inter.regular,
        marginTop: 2,
        fontWeight: '400',
    },
    txAmount: {
        fontSize: 14,
        fontWeight: '500',
        fontFamily: fontsCatalogue.Inter.medium,
        color: colors.desaturatedBlue,
    },
})