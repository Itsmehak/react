import React, { memo } from "react";
import {
    StyleProp,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import {
    AddSquare,
    ArrowLeft,
    Message,
    NotificationBing,
    SearchNormal1,
} from "iconsax-react-nativejs";
import { SVGS } from "../../constants";
import { palette } from "../../theme";
import { fp, hp, wp } from "../../utils";
import { FONTS } from "../../constants/fonts";
interface PropsType {
    showLogo?: boolean;
    titleBig?: string;
    title?: string;
    showBack?: boolean;
    onBackPress?: () => void;
    showBell?: boolean;
    showSearch?: boolean;
    showAdd?: boolean;
    haveNotification?: boolean;
    containerStyle?: StyleProp<ViewStyle>;
    renderRight?: React.ReactNode;
    backButtonCustom?: React.ReactNode;
    showMessage?: boolean;
}

const AppHeader: React.FC<PropsType> = ({
    showLogo,
    title,
    titleBig,
    showBack = false,
    haveNotification = false,
    showBell = false,
    showMessage = false,
    showSearch = false,
    showAdd = false,
    renderRight,
    backButtonCustom,
    onBackPress,
    containerStyle,
}) => {

    const navigation = useNavigation();

    const onMenuItemPress = (redirectTo: any) => {
        // Redirection logic can be added here
    };

    return (
        <View style={[styles.headerContainer, containerStyle]}>
            {/* Left Section */}
            <View style={styles.leftSection}>
                {!!backButtonCustom ? (
                    backButtonCustom
                ) : (
                    <>
                        {showBack && (
                            <TouchableOpacity
                                onPress={() => {
                                    onBackPress ? onBackPress() : navigation.goBack();
                                }}
                            >
                                <ArrowLeft size={24} color={palette.black} />
                            </TouchableOpacity>
                        )}
                    </>
                )}

                {showLogo && (
                    <SVGS.SPLASH_LOGO color={palette.primary} width={wp(91)} height={hp(40)} />
                )}

                {titleBig && (
                    <Text
                        style={[
                            styles.bigTitle,
                            { color: palette.black },
                        ]}
                        numberOfLines={1}
                    >
                        {titleBig}
                    </Text>
                )}
            </View>

            {/* Center Section */}
            <View style={styles.centerSection}>
                {title && (
                    <Text
                        style={[
                            styles.title,
                            { color: palette.black },
                        ]}
                        numberOfLines={1}
                    >
                        {title}
                    </Text>
                )}
            </View>

            {/* Right Section */}
            <View style={styles.rightSection}>
                {showBell && (
                    <TouchableOpacity
                        onPress={() => onMenuItemPress("/notification")}
                    >
                        <NotificationBing
                            size={24}
                            color={palette.black}
                        />
                        {haveNotification && (
                            <View style={styles.notificationDot} />
                        )}
                    </TouchableOpacity>
                )}

                {showMessage && (
                    <TouchableOpacity>
                        <Message size={24} color={palette.black} />
                    </TouchableOpacity>
                )}

                {showSearch && (
                    <TouchableOpacity>
                        <SearchNormal1
                            size={24}
                            color={palette.black}
                        />
                        {haveNotification && (
                            <View style={styles.notificationDot} />
                        )}
                    </TouchableOpacity>
                )}

                {showAdd && (
                    <TouchableOpacity>
                        <AddSquare size={24} color={palette.black} />
                    </TouchableOpacity>
                )}

                {renderRight && renderRight}
            </View>
        </View>
    );
};

export default memo(AppHeader);

const styles = StyleSheet.create({
    headerContainer: {
        height: hp(60),
        paddingHorizontal: wp(16),
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "transparent",
    },
    leftSection: {
        flexDirection: "row",
        alignItems: "center",
        gap: wp(8),
        minWidth: wp(24),
    },
    centerSection: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    rightSection: {
        flexDirection: "row",
        alignItems: "center",
        gap: wp(16),
        minWidth: 24,
    },
    title: {
        fontSize: fp(18),
        fontWeight: "500",
        textAlign: "center",
        fontFamily: FONTS.DMSans,
    },
    bigTitle: {
        fontSize: fp(24),
        fontWeight: "500",
        fontFamily: FONTS.DMSans,
    },
    notificationDot: {
        position: "absolute",
        top: 0,
        right: 0,
        width: wp(6),
        height: hp(6),
        borderRadius: wp(3),
        backgroundColor: "#DC2626",
    },
});
