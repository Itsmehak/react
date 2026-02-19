import { View, StyleSheet } from 'react-native';
import { hp, wp } from '../../utils';
import { Button } from '../../components/buttons';
import {
    Container,
    AppCard,
    AppHeader,
    AppFooter,
    AppStepper,
    AppTitle,
    AppDescription,
} from '../../components/common';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { SCREEN_NAMES } from '../../constants/screenNames';
import { RootStackParamList, PreviewVideoScreenNavigationProp } from '../../navigation/types';
import { Play } from 'iconsax-react-nativejs';
import { palette } from '../../theme/colors';

const PreviewVideoScreen = () => {
    const navigation = useNavigation<PreviewVideoScreenNavigationProp>();
    const route = useRoute<RouteProp<RootStackParamList, typeof SCREEN_NAMES.PREVIEW_VIDEO>>();
    const { videoPath } = route.params || {};

    console.log('Previewing video at:', videoPath);

    return (
        <Container
            useGradient
            topSafeArea={true}
            renderHeader={
                <View>
                    <AppHeader showBack={true} />
                    <AppStepper
                        steps={['Upload Your Video', 'Upload Your Audio']}
                        currentStep={0}
                        progress={0.6}
                    />
                </View>
            }
            isScrollable={false}
        >
            <View style={styles.mainContainer}>
                <AppCard isShowRightIcon={true}>
                    <View style={{ alignItems: 'center' }}>
                        <AppTitle title="Preview Your Recorded Video" mB={hp(4)} />
                        <AppDescription
                            text="Please upload a short video as instructed. Make sure your face is clearly visible and the video is recorded in good lighting."
                            mB={hp(22)}
                            textAlign="center"
                        />

                        {/* Preview Area Placeholder */}
                        <View style={styles.previewPlaceholder}>
                            <View style={styles.playButtonCircle}>
                                <Play size={24} color={palette.white} variant="Bold" />
                            </View>
                        </View>

                        <View style={styles.buttonRow}>
                            <Button
                                title="Record Again"
                                variant="outline"
                                style={styles.flexButton}
                                onPress={() => navigation.navigate(SCREEN_NAMES.RECORD_VIDEO)}
                            />
                            <Button
                                title="Next"
                                style={styles.flexButton}
                                onPress={() => navigation.navigate(SCREEN_NAMES.SUCCESS)}
                            />
                        </View>

                        <AppFooter />
                    </View>
                </AppCard>
            </View>
        </Container >
    );
};

export default PreviewVideoScreen;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    previewPlaceholder: {
        width: '100%',
        height: hp(180),
        backgroundColor: '#F0F9F9',
        borderRadius: wp(12),
        borderWidth: 1,
        borderColor: '#97D6D3',
        borderStyle: 'dashed',
        marginBottom: hp(22),
        justifyContent: 'center',
        alignItems: 'center',
    },
    playButtonCircle: {
        width: wp(40),
        height: wp(40),
        borderRadius: wp(20),
        backgroundColor: palette.primaryDark,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonRow: {
        flexDirection: 'row',
        width: '100%',
        marginBottom: hp(16),
        gap: wp(12),
    },
    flexButton: {
        flex: 1,
    },
});
