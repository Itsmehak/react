import React, { memo, ReactNode } from "react";
import {
    FlatList,
    View,
    StyleSheet,
    ActivityIndicator,
    StyleProp,
    ViewStyle,
    Image,
} from "react-native";
import { useSafeAreaInsets, SafeAreaView } from "react-native-safe-area-context";

import { palette } from "../../theme";
import { hp, wp } from "../../utils";
import { IMAGES } from "../../constants";

interface ContainerProps {
    style?: StyleProp<ViewStyle>;
    contentContainerStyle?: StyleProp<ViewStyle>;
    isScrollable?: boolean;
    children?: ReactNode;
    isPadding?: boolean;
    isLoading?: boolean;
    isSafeArea?: boolean;
    renderHeader?: ReactNode;
    renderBottom?: ReactNode;
    topSafeArea?: boolean;
    showWaveBackground?: boolean;

    /** Gradient */
    useGradient?: boolean;
    gradientColors?: string[];
}

/* ---------------- Gradient Wrapper ---------------- */

const GradientWrapper = ({
    useGradient,
}: {
    useGradient?: boolean;
}) => {
    if (!useGradient) return null;

    return (
        <View style={StyleSheet.absoluteFill}>
            <Image
                source={IMAGES.BG}
                style={styles.backgroundImage}
                resizeMode="cover"
            />
        </View>
    );
};

/* ---------------- Container ---------------- */

const Container: React.FC<ContainerProps> = ({
    style,
    contentContainerStyle,
    children,
    isScrollable = true,
    isPadding = true,
    isSafeArea = true,
    isLoading = false,
    renderHeader,
    renderBottom,
    topSafeArea = true,
    useGradient = true,
}) => {
    const insets = useSafeAreaInsets();

    const Wrapper = isSafeArea ? SafeAreaView : View;
    const paddingTop = (topSafeArea && !isSafeArea) ? insets.top : 0;

    const contentStyle = [
        styles.contentContainer,
        isPadding && styles.paddingHorizontal,
        contentContainerStyle,
    ];

    const edges: Array<'top' | 'bottom' | 'left' | 'right'> = ['left', 'right', 'bottom'];
    if (topSafeArea && isSafeArea) edges.push('top');

    return (
        <View style={[styles.container, style]}>
            <GradientWrapper useGradient={useGradient} />

            <Wrapper edges={edges} style={[styles.flex, { paddingTop }]}>
                {renderHeader}

                <View style={styles.flex}>
                    {isScrollable ? (
                        <FlatList
                            data={[{ key: "content" }]}
                            keyExtractor={(item) => item.key}
                            renderItem={() => <>{children}</>}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={contentStyle}
                            keyboardShouldPersistTaps="handled"
                        />
                    ) : (
                        <View style={contentStyle}>{children}</View>
                    )}

                    {isLoading && (
                        <View style={styles.loaderOverlay}>
                            <ActivityIndicator
                                size="large"
                                color={palette.primary}
                            />
                        </View>
                    )}
                </View>

                {renderBottom}
            </Wrapper>
        </View>
    );
};


export default memo(Container);

/* ---------------- Styles ---------------- */

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: palette.lightBackground || '#EDF6FB',
    },
    flex: {
        flex: 1,
    },
    contentContainer: {
        flexGrow: 1,
        paddingVertical: hp(16),
    },
    paddingHorizontal: {
        paddingHorizontal: wp(16),
    },
    loaderOverlay: {
        // ...StyleSheet.absoluteFillObject,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#00000010",
    },
    backgroundImage: {
        width: '100%',
        height: '100%',
    },
});
