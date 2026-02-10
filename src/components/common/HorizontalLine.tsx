import { memo } from "react";
import { Text, View, StyleSheet } from "react-native";
import { fp } from "../../utils";
import { palette } from "../../theme";

const HorizontalLine = ({
    style,
    text = "",
}: {
    style?: any;
    text?: string;
}) => {
    return (
        <View style={[styles.line, style]}>
            {!!text && (
                <Text style={styles.text}>
                    {text}
                </Text>
            )}
        </View>
    );
};

export default memo(HorizontalLine);

const styles = StyleSheet.create({
    line: {
        width: "100%",
        height: 0.5,
        backgroundColor: palette.topDivider,
        alignItems: "center",
        justifyContent: "center",
    },
    text: {
        position: "absolute",
        backgroundColor: "transparent",
        paddingHorizontal: 4,
        fontSize: fp(14),
        color: palette.borderColor,
    },
});
