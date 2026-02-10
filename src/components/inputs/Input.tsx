import React, { memo, useState, useCallback, useMemo, forwardRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
  TextInputProps,
} from 'react-native';
import { fp, hp, wp } from '../../utils';
import { palette } from '../../theme/colors';
import { FONTS } from '../../constants/fonts';

interface InputProps extends Omit<TextInputProps, 'style'> {
  /** Label text above the input */
  label?: string;
  /** Error message to display */
  error?: string;
  /** Custom container style */
  containerStyle?: StyleProp<ViewStyle>;
  /** Custom label style */
  labelStyle?: StyleProp<TextStyle>;
  /** Custom input wrapper style */
  inputWrapperStyle?: StyleProp<ViewStyle>;
  /** Custom input style */
  inputStyle?: StyleProp<TextStyle>;
  /** Custom error text style */
  errorStyle?: StyleProp<TextStyle>;
  /** Border color for default state */
  borderColor?: string;
  /** Border color for focused state */
  focusedBorderColor?: string;
  /** Border color for error state */
  errorBorderColor?: string;
  /** Border radius */
  borderRadius?: number;
  /** Border width */
  borderWidth?: number;
  /** Input height */
  height?: number;
  /** Background color */
  backgroundColor?: string;
  /** Label color */
  labelColor?: string;
  /** Input text color */
  textColor?: string;
  /** Placeholder text color */
  placeholderColor?: string;
  /** Error text color */
  errorColor?: string;
  /** Font family for input */
  fontFamily?: string;
  /** Font size for input */
  fontSize?: number;
  /** Label font size */
  labelFontSize?: number;
  /** Error font size */
  errorFontSize?: number;
  /** Left icon component */
  leftIcon?: React.ReactNode;
  /** Right icon component */
  rightIcon?: React.ReactNode;
  /** Disabled state */
  disabled?: boolean;
  /** Disabled background color */
  disabledBackgroundColor?: string;
}

const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      error,
      containerStyle,
      labelStyle,
      inputWrapperStyle,
      inputStyle,
      errorStyle,
      borderColor = palette.borderColor,
      focusedBorderColor = palette.primary,
      errorBorderColor = palette.error,
      borderRadius = wp(4),
      borderWidth = 1,
      height = hp(48),
      backgroundColor = 'transparent',
      labelColor = palette.label,
      textColor = palette.black,
      placeholderColor = palette.text,
      errorColor = palette.carmineRed,
      fontFamily = FONTS.DMSans,
      fontSize = fp(16),
      labelFontSize = fp(14),
      errorFontSize = fp(14),
      leftIcon,
      rightIcon,
      disabled = false,
      disabledBackgroundColor = palette.disabledBackground,
      onFocus,
      onBlur,
      ...textInputProps
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);

    // Handle focus
    const handleFocus = useCallback<NonNullable<TextInputProps['onFocus']>>(
      e => {
        setIsFocused(true);
        onFocus?.(e);
      },
      [onFocus],
    );

    // Handle blur
    const handleBlur = useCallback<NonNullable<TextInputProps['onBlur']>>(
      e => {
        setIsFocused(false);
        onBlur?.(e);
      },
      [onBlur],
    );

    // Determine current border color
    const currentBorderColor = useMemo(() => {
      if (error) return errorBorderColor;
      if (isFocused) return focusedBorderColor;
      return borderColor;
    }, [error, isFocused, errorBorderColor, focusedBorderColor, borderColor]);

    // Memoize wrapper styles
    const wrapperStyles = useMemo(
      () => [
        styles.inputWrapper,
        {
          borderColor: currentBorderColor,
          borderRadius,
          borderWidth,
          height,
          backgroundColor: disabled ? disabledBackgroundColor : backgroundColor,
        },
        inputWrapperStyle,
      ],
      [
        currentBorderColor,
        borderRadius,
        borderWidth,
        height,
        backgroundColor,
        disabled,
        disabledBackgroundColor,
        inputWrapperStyle,
      ],
    );

    // Memoize input styles
    const inputStyles = useMemo(
      () => [
        styles.input,
        {
          color: textColor,
          fontFamily,
          fontSize,
        },
        inputStyle,
      ],
      [textColor, fontFamily, fontSize, inputStyle],
    );

    // Memoize label styles
    const labelStyles = useMemo(
      () => [
        styles.label,
        {
          color: labelColor,
          fontSize: labelFontSize,
          fontFamily,
        },
        labelStyle,
      ],
      [labelColor, labelFontSize, fontFamily, labelStyle],
    );

    // Memoize error styles
    const errorStyles = useMemo(
      () => [
        styles.error,
        {
          color: errorColor,
          fontSize: errorFontSize,
          fontFamily,
        },
        errorStyle,
      ],
      [errorColor, errorFontSize, fontFamily, errorStyle],
    );

    return (
      <View style={[styles.container, containerStyle]}>
        {label && <Text style={labelStyles}>{label}</Text>}

        <View style={wrapperStyles}>
          {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}

          <TextInput
            ref={ref}
            style={inputStyles}
            placeholderTextColor={placeholderColor}
            editable={!disabled}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...textInputProps}
          />

          {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
        </View>

        {error && <Text style={errorStyles}>{error}</Text>}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    marginBottom: hp(6),
    fontWeight: '400',
    color: palette.label,
    fontSize: fp(14),
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(16),
  },
  input: {
    flex: 1,
    height: '100%',
    padding: 0,
  },
  leftIcon: {
    marginRight: wp(12),
  },
  rightIcon: {
    marginLeft: wp(12),
  },
  error: {
    marginTop: hp(8),
    fontWeight: '400',
  },
});

export default memo(Input);
