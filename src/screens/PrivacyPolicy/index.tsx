import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { hp, wp, fp } from '../../utils';
import {
    Container,
    AppHeader,
    AppFooter,
    AppCard,
    AppTitle,
    AppDescription,
} from '../../components/common';
import { useNavigation } from '@react-navigation/native';
import { palette } from '../../theme/colors';
import { FONTS } from '../../constants';

const PrivacyPolicyScreen = () => {
    const navigation = useNavigation();

    return (
        <Container
            useGradient
            topSafeArea={true}
            renderHeader={<AppHeader showBack={true} title="Privacy Policy" />}
        >
            <View style={styles.mainContainer}>
                <AppCard>
                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                        <View>
                            <AppTitle title="Privacy Policy" mB={hp(16)} />
                        </View>

                        <AppDescription
                            text="At GhostProof Corporation, we value and respect your privacy. This Privacy Policy explains how we collect, use, and protect your information when you interact with our services."
                            mB={hp(20)}
                            textAlign='left'
                        />

                        <AppTitle
                            title="1. Information We Collect"
                            fontSize={fp(12)}
                            fontWeight="700"
                            textAlign="left"
                            mB={hp(22)}
                            color={palette.lightText}
                        />
                        <View style={styles.bulletList}>
                            <View style={styles.bulletItem}>
                                <AppDescription text="•" mR={wp(8)} mB={0} />
                                <AppDescription
                                    text="User Data: Basic details provided during authentication (e.g., email, name, or enterprise credentials)."
                                    textAlign="left"
                                    style={{ flex: 1 }}
                                    mB={0}
                                />
                            </View>
                            <View style={styles.bulletItem}>
                                <AppDescription text="•" mR={wp(8)} mB={0} />
                                <AppDescription
                                    text="Biometric Data: Facial, voice, or eye verification inputs, collected only for authentication purposes."
                                    textAlign="left"
                                    style={{ flex: 1 }}
                                    mB={0}
                                />
                            </View>
                            <View style={styles.bulletItem}>
                                <AppDescription text="•" mR={wp(8)} mB={0} />
                                <AppDescription
                                    text="Device & Usage Data: Technical information such as as device type, IP address, session activity, and risk signals."
                                    textAlign="left"
                                    style={{ flex: 1 }}
                                    mB={0}
                                />
                            </View>
                        </View>

                        <AppTitle
                            title="2. How We Use Your Information"
                            fontSize={fp(12)}
                            fontWeight="700"
                            textAlign="left"
                            mB={hp(22)}
                            color={palette.lightText}
                        />
                        <View style={styles.bulletList}>
                            <View style={styles.bulletItem}>
                                <AppDescription text="•" mR={wp(8)} mB={0} />
                                <AppDescription
                                    text="To verify and secure user identity."
                                    textAlign="left"
                                    style={{ flex: 1 }}
                                    mB={0}
                                />
                            </View>
                            <View style={styles.bulletItem}>
                                <AppDescription text="•" mR={wp(8)} mB={0} />
                                <AppDescription
                                    text="To detect and prevent fraud or unauthorized access."
                                    textAlign="left"
                                    style={{ flex: 1 }}
                                    mB={0}
                                />
                            </View>
                        </View>

                        <View style={{ marginTop: hp(40), alignItems: 'center' }}>
                            <AppFooter />
                        </View>
                    </ScrollView>
                </AppCard>
            </View>
        </Container>
    );
};

export default PrivacyPolicyScreen;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        paddingBottom: hp(20),
    },
    bulletList: {
        marginBottom: hp(20),
    },
    bulletItem: {
        flexDirection: 'row',
        marginBottom: hp(8),
        paddingRight: wp(10),
    },
    bullet: {
        fontSize: fp(14),
        color: palette.text,
        marginRight: wp(8),
    },
});
