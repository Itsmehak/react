import React from 'react';
import { StyleSheet, ViewStyle, StyleProp, View } from 'react-native';
import { hp, wp } from '../../utils';
import { palette } from '../../theme/colors';
import { SVGS } from '../../constants/svgs';

interface AppCardProps {
    children: React.ReactNode;
    isShowRightIcon?: boolean;
    style?: StyleProp<ViewStyle>;
}

const AppCard: React.FC<AppCardProps> = ({
    children,
    isShowRightIcon = false,
    style
}) => {
    return (
        <View style={[styles.card, style]}>
            {isShowRightIcon && (
                <View style={styles.rightIconContainer}>
                    <SVGS.LOCK_ICON width={wp(30)} height={hp(30)} />
                </View>
            )}
            {children}
        </View>
    );
};

export default AppCard;

const styles = StyleSheet.create({
    card: {
        width: '100%',
        backgroundColor: palette.white,
        borderRadius: 24,
        paddingHorizontal: wp(32),
        paddingVertical: hp(32),
        shadowColor: palette.black,
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 10,
        borderWidth: 1,
        borderColor: palette.primary,
        position: 'relative',
    },
    rightIconContainer: {
        position: 'absolute',
        top: hp(20),
        right: wp(20),
        zIndex: 1,
    },
});
