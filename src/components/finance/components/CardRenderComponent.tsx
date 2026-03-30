import { ImageBackground, StyleSheet, View } from 'react-native'
import React from 'react'
import { CustomText } from '@/components/atoms'
import CardBg from '../../../assets/images/card.png';
import { CardDetail } from '../helpers';
import { colors } from '@/utils/colors';


const CardRenderComponent = ({ item }: { item: CardDetail }) => {
    return (
        <View>
            <ImageBackground
                source={CardBg}
                style={styles.cardVisual}
                resizeMode='cover'
                imageStyle={{ width: '100%', height: '100%', borderRadius: 16 }}
            >
                <View style={styles.cardContent}>
                    <View style={{ gap: 4 }}>
                        <CustomText style={styles.cardNumber}>{item.cardNumber}</CustomText>
                        <CustomText style={styles.cardValidThruText}>{'VALID\nTHRU'}{'     '}
                            <CustomText style={styles.cardValidThru}>{item.validThru}
                            </CustomText>
                        </CustomText>
                    </View>
                    <View style={{ alignItems: 'flex-end', gap: 4 }}>
                        <CustomText style={styles.cardBal}>{item.balance}</CustomText>
                        <CustomText style={styles.cardBalName}>{item.name}</CustomText>
                    </View>
                </View>
            </ImageBackground>
        </View>
    )
}

export default CardRenderComponent

const styles = StyleSheet.create({
    cardBal: {
        color: colors.offWhite,
        fontSize: 16,
        fontWeight: '500',
    },
    cardBalName: {
        color: colors.offWhite,
        fontSize: 12,
        fontWeight: '500',
    },
    cardValidThruText: {
        color: colors.offWhite,
        fontSize: 6,
        fontWeight: '400',
        lineHeight: 8,
    },
    cardValidThru: {
        color: colors.offWhite,
        fontSize: 12,
        fontWeight: '400',
    },
    cardNumber: {
        color: colors.offWhite,
        fontSize: 16,
        fontWeight: '500',
        letterSpacing: 2,
    },
    cardContent: {
        width: '100%',
        paddingHorizontal: 40,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20
    },
    cardVisual: {
        width: 360,
        borderRadius: 16,
        height: 166,
        justifyContent: 'center',
        marginBottom: -50,
        marginTop: 5,
        backgroundColor: 'white',
        alignSelf: 'center',
        alignItems: 'center',
    },
})