import React, { memo, useMemo, useCallback } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
  StyleProp,
  ViewStyle,
  TextStyle,
  GestureResponderEvent,
  DimensionValue,
} from 'react-native';
import { palette } from '../../theme/colors';
import { fp, hp, wp } from '../../utils';
import { FONTS } from '../../constants/fonts';

type ButtonVariant = 'primary' | 'secondary' | 'outline';

interface ButtonProps {
  /** Button title text */
  title: string;
  variant?: ButtonVariant;
  onPress?: (event: GestureResponderEvent) => void;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  backgroundColor?: string;
  titleColor?: string;
  disabledBackgroundColor?: string;
  disabledTitleColor?: string;
  borderRadius?: number;
  borderColor?: string;
  borderWidth?: number;
  height?: number;
  width?: DimensionValue;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  loadingColor?: string;
  iconSpacing?: number;
  activeOpacity?: number;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: TextStyle['fontWeight'];
  testID?: string;
}

const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  onPress,
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  backgroundColor,
  titleColor,
  disabledBackgroundColor,
  disabledTitleColor,
  borderRadius = wp(4),
  borderColor,
  borderWidth,
  height,
  width,
  fullWidth = false,
  style,
  titleStyle,
  loadingColor,
  iconSpacing = wp(8),
  activeOpacity = 0.7,
  fontFamily,
  fontSize,
  fontWeight,
  testID,
}) => {
  // Determine if button is interactive
  const isInteractive = !disabled && !loading;

  // Get background color based on variant and state
  const getBackgroundColor = useCallback(() => {
    if (disabled) {
      return disabledBackgroundColor ?? palette.disabledBackground;
    }
    if (variant === 'primary') {
      return backgroundColor ?? palette.primaryDark;
    }
    // Secondary or Outline variant
    return backgroundColor ?? palette.secondaryBackground;
  }, [disabled, variant, backgroundColor, disabledBackgroundColor]);

  // Get title color based on state
  const getTitleColor = useCallback(() => {
    if (disabled) {
      return disabledTitleColor ?? palette.disabledText;
    }
    if (variant === 'primary') {
      return titleColor ?? palette.white;
    }
    return titleColor ?? palette.primaryDark;
  }, [disabled, titleColor, disabledTitleColor, variant]);

  // Get border style for secondary variant
  const getBorderStyle = useCallback(() => {
    if (variant === 'secondary' || variant === 'outline') {
      return {
        borderWidth: borderWidth ?? 1,
        borderColor: disabled
          ? palette.disabledBackground
          : borderColor ?? palette.primaryDark,
      };
    }
    if (borderWidth) {
      return {
        borderWidth,
        borderColor: borderColor ?? 'transparent',
      };
    }
    return {};
  }, [variant, borderWidth, borderColor, disabled]);

  // Memoize container styles
  const containerStyles = useMemo(() => {
    const baseStyle: ViewStyle = {
      backgroundColor: getBackgroundColor(),
      borderRadius,
      height: height ?? hp(40),
      ...getBorderStyle(),
    };

    if (fullWidth) {
      baseStyle.width = '100%';
    } else if (width) {
      baseStyle.width = width;
    }

    return [styles.container, baseStyle, style];
  }, [
    getBackgroundColor,
    borderRadius,
    height,
    width,
    fullWidth,
    getBorderStyle,
    style,
  ]);

  // Memoize title styles
  const textStyles = useMemo(() => {
    const baseStyle: TextStyle = {
      color: getTitleColor(),
      fontFamily: fontFamily ?? FONTS.DMSans,
      fontSize: fontSize ?? fp(12),
      fontWeight: fontWeight ?? '700',
      paddingVertical: hp(12),
    };

    return [styles.title, baseStyle, titleStyle];
  }, [getTitleColor, fontFamily, fontSize, fontWeight, titleStyle]);

  // Handle press
  const handlePress = useCallback(
    (event: GestureResponderEvent) => {
      if (isInteractive && onPress) {
        onPress(event);
      }
    },
    [isInteractive, onPress],
  );

  // Render icon
  const renderIcon = () => {
    if (!icon) return null;
    return <View style={{ marginRight: iconPosition === 'left' ? iconSpacing : 0, marginLeft: iconPosition === 'right' ? iconSpacing : 0 }}>{icon}</View>;
  };

  // Render content
  const renderContent = () => {
    if (loading) {
      return (
        <ActivityIndicator
          size="small"
          color={loadingColor ?? getTitleColor()}
        />
      );
    }

    return (
      <View style={styles.contentContainer}>
        {iconPosition === 'left' && renderIcon()}
        <Text style={textStyles} numberOfLines={1}>
          {title}
        </Text>
        {iconPosition === 'right' && renderIcon()}
      </View>
    );
  };

  return (
    <TouchableOpacity
      style={containerStyles}
      onPress={handlePress}
      disabled={!isInteractive}
      activeOpacity={activeOpacity}
      testID={testID}>
      {renderContent()}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(24),
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: fp(12),
    fontWeight: '700',
    textAlign: 'center',
  },
});

export default memo(Button);

