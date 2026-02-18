import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { hp, wp, fp } from '../../utils';
import {
    Container,
    AppCard,
    AppHeader,
    AppFooter,
    AppStepper,
    AppTitle,
    AppDescription,
} from '../../components/common';
import { useNavigation } from '@react-navigation/native';
import { SCREEN_NAMES } from '../../constants/screenNames';
import { UploadVideoFromDeviceScreenNavigationProp } from '../../navigation/types';
import { SVGS } from '../../constants/svgs';
import { palette } from '../../theme/colors';
import { FONTS } from '../../constants';

const UploadVideoFromDeviceScreen = () => {
    const navigation = useNavigation<UploadVideoFromDeviceScreenNavigationProp>();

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
                        progress={0.4}
                    />
                </View>
            }
            isScrollable={false}
        >
            <View style={styles.mainContainer}>
                <AppCard isShowRightIcon={true}>
                    <View style={{ alignItems: 'center' }}>
                        <AppTitle title="Upload Video From Device" mB={hp(4)} />
                        <AppDescription
                            text="Please upload a short video as instructed. Make sure your face is clearly visible and the video is recorded in good lighting."
                            mB={hp(22)}
                            textAlign="center"
                        />

                        {/* Upload Area Placeholder */}
                        <TouchableOpacity style={styles.uploadPlaceholder} onPress={() => navigation.navigate(SCREEN_NAMES.PREVIEW_VIDEO, { videoPath: '' })}>
                            <SVGS.UPLOAD width={wp(24)} height={hp(24)} style={{ marginBottom: hp(8) }} />
                            <Text style={styles.uploadText}>Upload File</Text>
                            <Text style={styles.subText}>File supported (MP4/MOV only)</Text>
                            <Text style={styles.subText}>Note: File size must be 5MB or less.</Text>
                            <Text style={[styles.uploadText, { color: palette.primaryDark, marginTop: hp(4) }]}>Browse</Text>
                        </TouchableOpacity>

                        <AppFooter />
                    </View>
                </AppCard>
            </View>
        </Container >
    );
};

export default UploadVideoFromDeviceScreen;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    uploadPlaceholder: {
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
        padding: wp(20),
    },
    uploadText: {
        fontSize: fp(14),
        fontWeight: '600',
        color: palette.text,
        fontFamily: FONTS.DMSans,
    },
    subText: {
        fontSize: fp(10),
        color: palette.text,
        fontFamily: FONTS.DMSans,
        textAlign: 'center',
    }
});
