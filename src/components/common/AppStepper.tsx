import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { palette } from '../../theme/colors';
import { fp, hp, wp } from '../../utils';
import { FONTS } from '../../constants';

interface AppStepperProps {
    steps: string[];
    currentStep: number;
    progress?: number; // 0 to 1 for the line between current and next step
}

const AppStepper: React.FC<AppStepperProps> = ({ steps, currentStep, progress = 0 }) => {
    return (
        <View style={styles.container}>
            <View style={styles.stepsWrapper}>
                {steps.map((label, index) => {
                    const isFirst = index === 0;

                    return (
                        <React.Fragment key={index}>
                            {/* Connector Line Before */}
                            {!isFirst && (
                                <View style={styles.lineTrack}>
                                    <View
                                        style={[
                                            styles.lineIndicator,
                                            {
                                                width: index <= currentStep ? '100%' : (index === currentStep + 1 ? `${progress * 100}%` : '0%'),
                                            },
                                        ]}
                                    />
                                </View>
                            )}

                            <View style={styles.stepItem}>
                                <View
                                    style={[
                                        styles.circle,
                                        {
                                            backgroundColor: palette.primary,
                                        },
                                    ]}
                                >
                                    <Text style={styles.stepNumber}>{index + 1}</Text>
                                </View>
                                <Text
                                    style={[
                                        styles.label,
                                        {
                                            color: palette.primaryDark,
                                            fontWeight: '600',
                                        },
                                    ]}
                                >
                                    {label}
                                </Text>
                            </View>
                        </React.Fragment>
                    );
                })}
            </View>
        </View>
    );
};

export default AppStepper;

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingBottom: hp(40), // Space for labels below
        marginTop: hp(10),
    },
    stepsWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: wp(60),
    },
    stepItem: {
        alignItems: 'center',
        zIndex: 2,
    },
    circle: {
        width: wp(24),
        height: wp(24),
        borderRadius: wp(18),
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepNumber: {
        color: palette.white,
        fontSize: fp(10),
        fontWeight: '600',
    },
    lineTrack: {
        flex: 1,
        height: hp(6),
        backgroundColor: '#D9F2F1',
        marginHorizontal: -wp(4),
        zIndex: 1,
        borderRadius: hp(3),
        overflow: 'hidden',
    },
    lineIndicator: {
        height: '100%',
        backgroundColor: palette.primary,
    },
    label: {
        position: 'absolute',
        top: hp(44),
        width: wp(140),
        textAlign: 'center',
        fontSize: fp(14),
        fontFamily: FONTS.DMSans,
    },
});
