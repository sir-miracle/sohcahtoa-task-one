import { Pressable, StyleSheet, View } from 'react-native'
import React from 'react'
import { colors } from '@/utils/colors'
import { CustomText } from '../atoms'


const QuickAction = ({
    mci,
    label,
    onPress,
}: {
    mci: React.ReactNode;
    label: string;
    onPress: () => void;
}) => {
    return (
        <Pressable style={styles.quickCard} onPress={onPress}>
            <View style={styles.quickIconWrap}>
                {mci}
            </View>
            <CustomText style={styles.quickLabel}>{label}</CustomText>
        </Pressable>
    )
}

export default QuickAction

const styles = StyleSheet.create({
    quickCard: {
        width: 82,
        height: 82,
        backgroundColor: colors.offWhite,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.lightGray,
        paddingVertical: 12,
        paddingHorizontal: 8,
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    quickIconWrap: {
        marginBottom: 4,
    },
    quickLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: colors.desaturatedBlue,
        textAlign: 'center',
        lineHeight: 16,
    },
})