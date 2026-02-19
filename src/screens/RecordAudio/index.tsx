import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Text, ActivityIndicator } from 'react-native';
import { Camera, useCameraDevice, useCameraPermission, useMicrophonePermission } from 'react-native-vision-camera';
import { hp, wp, fp } from '../../utils';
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
import { useNavigation } from '@react-navigation/native';
import { SCREEN_NAMES } from '../../constants/screenNames';
import { RecordVideoScreenNavigationProp } from '../../navigation/types';
import App from '../../../App';
import { SVGS } from '../../constants/svgs';

const RecordVideoScreen = () => {
    const navigation = useNavigation<RecordVideoScreenNavigationProp>();

    // Camera state and refs
    const camera = useRef<Camera>(null);
    const device = useCameraDevice('front');
    const { hasPermission: hasCameraPermission, requestPermission: requestCameraPermission } = useCameraPermission();
    const { hasPermission: hasMicrophonePermission, requestPermission: requestMicrophonePermission } = useMicrophonePermission();

    const [isRecording, setIsRecording] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const [isCameraReady, setIsCameraReady] = useState(false);

    useEffect(() => {
        const checkPermissions = async () => {
            if (!hasCameraPermission) await requestCameraPermission();
            if (!hasMicrophonePermission) await requestMicrophonePermission();
        };
        checkPermissions();
    }, [hasCameraPermission, hasMicrophonePermission, requestCameraPermission, requestMicrophonePermission]);


    useEffect(() => {
        let interval: any = null;
        if (isRecording) {
            interval = setInterval(() => {
                setSeconds((prev) => prev + 1);
            }, 1000);
        } else {
            clearInterval(interval);
            setSeconds(0);
        }
        return () => clearInterval(interval);
    }, [isRecording]);

    const handleStartRecording = async () => {
        if (camera.current == null || device == null) return;

        setIsRecording(true);
        camera.current.startRecording({
            onRecordingFinished: (video) => {
                setIsRecording(false);
                setSeconds(0);
                navigation.navigate(SCREEN_NAMES.PREVIEW_VIDEO, { videoPath: video.path });
            },
            onRecordingError: (error) => {
                console.error('Recording error:', error);
                setIsRecording(false);
                setSeconds(0);
            },
        });
    };

    const handleStopRecording = async () => {
        if (camera.current == null) return;
        await camera.current.stopRecording();
    };

    const formatTime = (totalSeconds: number) => {
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <Container
            useGradient
            topSafeArea={true}
            renderHeader={
                <View>
                    <AppHeader showBack={true} />
                    <AppStepper
                        steps={['Upload Your Video', 'Upload Your Audio']}
                        currentStep={1}
                        progress={0.8}
                    />
                </View>
            }
            isScrollable={false}
        >
            <View style={styles.mainContainer}>
                <AppCard isShowRightIcon={true}>
                    <View style={{ alignItems: 'center' }}>
                        <AppTitle title="Record Your Audio" mB={hp(4)} />
                        <AppDescription
                            text="Now upload the required audio sample.
Ensure you’re in a quiet environment for best results."
                            mB={hp(22)}
                            textAlign="center"
                        />

                        <View>
                            <AppTitle
                                title="Your security is our top priority – protected by advanced encryption. Stay safe, stay verified with GhostProof."
                                color='#00B5AD'
                                textAlign="center"
                            />
                            <SVGS.RECORD style={{ marginBottom: hp(22) }} width={wp(120)} height={hp(120)} />
                        </View>

                        {/* Recording Area */}
                        {/* <View style={[styles.recordingPlaceholder, isRecording && styles.recordingActive]}>
                            {device != null && (hasCameraPermission && hasMicrophonePermission) ? (
                                <>
                                    <Camera
                                        ref={camera}
                                        style={StyleSheet.absoluteFill}
                                        device={device}
                                        isActive={true}
                                        video={true}
                                        audio={true}
                                        onInitialized={() => setIsCameraReady(true)}
                                    />
                                    {!isCameraReady && (
                                        <View style={styles.loaderContainer}>
                                            <ActivityIndicator size="large" color="#97D6D3" />
                                        </View>
                                    )}
                                </>
                            ) : (
                                <View style={styles.loaderContainer}>
                                    <Text style={styles.errorText}>
                                        {!device ? 'Camera not found (Simulator)' : 'Permission denied'}
                                    </Text>
                                    {!device && __DEV__ && (
                                        <Button
                                            title="Simulate Recording (Dev)"
                                            onPress={() => navigation.navigate(SCREEN_NAMES.PREVIEW_VIDEO, { videoPath: 'dummy_path' })}
                                            style={{ marginTop: 20 }}
                                        />
                                    )}
                                </View>
                            )}
                            {isRecording && (
                                <View style={styles.recordingIndicator}>
                                    <View style={styles.dot} />
                                    <Text style={styles.timerText}>{formatTime(seconds)}</Text>
                                </View>
                            )}
                        </View> */}

                        <View style={styles.buttonContainer}>
                            {isRecording ? (
                                <Button
                                    title="Stop"
                                    fullWidth
                                    onPress={handleStopRecording}
                                />
                            ) : (
                                <Button
                                    title="Start Recording Video"
                                    fullWidth
                                    disabled={!isCameraReady}
                                    onPress={handleStartRecording}
                                />
                            )}
                        </View>

                        <AppFooter />
                    </View>
                </AppCard>
            </View >
        </Container >
    );
};

export default RecordVideoScreen;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    recordingPlaceholder: {
        width: '100%',
        height: hp(180),
        backgroundColor: '#F0F9F9',
        borderRadius: wp(12),
        borderWidth: 1,
        borderColor: '#97D6D3',
        borderStyle: 'dashed',
        marginBottom: hp(22),
    },
    recordingActive: {
        borderColor: '#FF0037',
        backgroundColor: '#FFF0F0',
    },
    recordingIndicator: {
        position: 'absolute',
        top: hp(12),
        left: wp(12),
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
        paddingHorizontal: wp(8),
        paddingVertical: hp(4),
        borderRadius: wp(4),
    },
    dot: {
        width: wp(8),
        height: wp(8),
        borderRadius: wp(4),
        backgroundColor: '#FF0037',
        marginRight: wp(6),
    },
    timerText: {
        color: '#FFFFFF',
        fontSize: fp(12),
        fontWeight: '600',
    },
    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        fontSize: fp(14),
        color: '#FF0037',
        textAlign: 'center',
        paddingHorizontal: wp(20),
    },
    buttonContainer: {
        width: '100%',
        marginBottom: hp(16),
    },
});
