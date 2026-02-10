import React from 'react';
import { Text, StyleSheet, TextStyle, StyleProp, TextProps } from 'react-native';
import { fp, hp } from '../../utils';
import { palette } from '../../theme/colors';
import { FONTS } from '../../constants/fonts';

interface AppDescriptionProps extends TextProps {
    text: string;
    style?: StyleProp<TextStyle>;
    mT?: number;
    mB?: number;
    mL?: number;
    mR?: number;
    mH?: number;
    mV?: number;
    color?: string;
    textAlign?: 'auto' | 'left' | 'right' | 'center' | 'justify';
    fontSize?: number;
    lineHeight?: number;
}

const AppDescription: React.FC<AppDescriptionProps> = ({
    text,
    style,
    mT,
    mB,
    mL,
    mR,
    mH,
    mV,
    color,
    textAlign,
    fontSize,
    lineHeight,
    ...props
}) => {
    return (
        <Text
            style={[
                styles.description,
                {
                    marginTop: mT,
                    marginBottom: mB,
                    marginLeft: mL,
                    marginRight: mR,
                    marginHorizontal: mH,
                    marginVertical: mV,
                    color: color ?? palette.text,
                    textAlign: textAlign ?? 'center',
                    fontSize: fontSize ?? fp(12),
                    lineHeight: lineHeight ?? fp(20),
                    fontFamily: FONTS.DMSans,
                },
                style
            ]}
            {...props}
        >
            {text}
        </Text>
    );
};

export default AppDescription;

const styles = StyleSheet.create({
    description: {
        // Base styles
    },
});
