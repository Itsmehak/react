import { View, StyleSheet } from 'react-native';
import { hp } from '../../utils';
import { Button } from '../../components/buttons';
import {
    Container,
    AppCard,
    AppHeader,
    AppFooter,
    AppTitle,
    AppDescription,
} from '../../components/common';
import { useNavigation } from '@react-navigation/native';
import { SCREEN_NAMES } from '../../constants/screenNames';
import { SuccessScreenNavigationProp } from '../../navigation/types';

const SuccessScreen = () => {
    const navigation = useNavigation<SuccessScreenNavigationProp>();

    return (
        <Container
            useGradient
            topSafeArea={true}
            renderHeader={<AppHeader showBack={true} />}
            isScrollable={false}
        >
            <View style={styles.mainContainer}>
                <AppCard isShowRightIcon={true}>
                    <View style={{ alignItems: 'center', paddingVertical: hp(40) }}>
                        <AppTitle title="Thank You!" mB={hp(16)} />
                        <AppDescription
                            text="You are successfully Upload Video."
                            mB={hp(22)}
                            textAlign="center"
                        />

                        <View style={styles.buttonContainer}>
                            <Button
                                title="Continue"
                                fullWidth
                                onPress={() => navigation.navigate(SCREEN_NAMES.UPLOAD_YOUR_AUDIO )}
                            />
                        </View>

                        <AppFooter />
                    </View>
                </AppCard>
            </View>
        </Container>
    );
};

export default SuccessScreen;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonContainer: {
        width: '100%',
        marginBottom: hp(16),
    },
});
