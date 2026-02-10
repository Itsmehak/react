import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { fp, wp } from '../../utils';
import { palette } from '../../theme/colors';
import { FONTS } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { SCREEN_NAMES } from '../../constants/screenNames';

const AppFooter = () => {
    const navigation = useNavigation<any>();

    return (
        <View style={styles.footerRow}>
            <Text style={styles.footerText}>
                Powered by <Text style={styles.brandText}>GhostProof™</Text>
            </Text>
            <View style={styles.footerSeparator} />
            <TouchableOpacity onPress={() => navigation.navigate(SCREEN_NAMES.PRIVACY_POLICY)}>
                <Text style={styles.footerLink}>Privacy Policy</Text>
            </TouchableOpacity>
        </View>
    );
};

export default AppFooter;

const styles = StyleSheet.create({
    footerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },

    footerText: {
        fontSize: fp(10),
        color: palette.text,
    },

    brandText: {
        color: palette.primary,
        fontWeight: '400',
    },

    footerSeparator: {
        width: 1,
        height: 12,
        backgroundColor: palette.borderColor,
        marginHorizontal: wp(10),
    },

    footerLink: {
        fontSize: fp(10),
        color: palette.primaryDark,
        textDecorationLine: 'underline',
        fontWeight: '600',
        fontFamily: FONTS.DMSans,
    },
});
