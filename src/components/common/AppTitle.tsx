import React from 'react';
import { Text, StyleSheet, TextStyle, StyleProp, TextProps } from 'react-native';
import { fp, hp } from '../../utils';
import { palette } from '../../theme/colors';
import { FONTS } from '../../constants/fonts';

interface AppTitleProps extends TextProps {
    title: string;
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
    fontWeight?: 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';
}

const AppTitle: React.FC<AppTitleProps> = ({
    title,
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
    fontWeight,
    ...props
}) => {
    return (
        <Text
            style={[
                styles.title,
                {
                    marginTop: mT,
                    marginBottom: mB ?? hp(16),
                    marginLeft: mL,
                    marginRight: mR,
                    marginHorizontal: mH,
                    marginVertical: mV,
                    color: color ?? palette.primaryDark,
                    textAlign: textAlign ?? 'center',
                    fontSize: fontSize ?? fp(20),
                    fontWeight: fontWeight ?? '600',

                },
                style
            ]}
            {...props}
        >
            {title}
        </Text>
    );
};

export default AppTitle;

const styles = StyleSheet.create({
    title: {
        // Base styles that aren't overridden by props
    },
});
