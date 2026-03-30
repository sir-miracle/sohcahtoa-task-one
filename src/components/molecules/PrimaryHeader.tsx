import { Pressable, StyleSheet, View } from 'react-native'
import React, { useMemo } from 'react'
import { colors, financeColors } from '@/utils/colors'
import { greetingForHour, strings } from '@/utils/strings'
import { Ionicons } from '@expo/vector-icons'
import { getInitials } from '@/utils/utilityFunctions'
import { CustomText } from '../atoms'

const PrimaryHeader = () => {
    const greeting = useMemo(() => greetingForHour(new Date().getHours()), []);
    return (
        <View style={styles.headerRow}>
            <View style={styles.avatar} accessibilityLabel={strings.a11y.profile}>
                <CustomText style={styles.avatarText}>{getInitials('Emmanuel', 'Israel')}</CustomText>
            </View>
            <View style={styles.headerTextCol}>
                <CustomText style={styles.greeting}>{greeting}</CustomText>
                <CustomText style={styles.userName}>{strings.user.fullName}</CustomText>
            </View>
            <View style={styles.headerActions}>
                <Pressable hitSlop={10} style={styles.iconBtn} accessibilityLabel={strings.a11y.search}>
                    <Ionicons name="search-outline" size={22} color={financeColors.text} />
                </Pressable>
                <Pressable hitSlop={10} style={styles.iconBtn} accessibilityLabel={strings.a11y.notifications}>
                    <View>
                        <Ionicons name="notifications-outline" size={22} color={financeColors.text} />
                        <View style={styles.notifDot} />
                    </View>
                </Pressable>
            </View>
        </View>
    )
}

export default PrimaryHeader

const styles = StyleSheet.create({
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
        color: colors.darkGray,
        marginBottom: 2,
    },
    userName: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.desaturatedBlue,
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
})