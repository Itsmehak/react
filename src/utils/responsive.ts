import { Dimensions, PixelRatio, Platform, StatusBar } from 'react-native';
import { initialWindowMetrics } from 'react-native-safe-area-context';


/**
 * Figma Design Base Dimensions
 * Update these values to match your Figma design frame size
 */
const FIGMA_BASE_WIDTH = 390; // Figma design width (iPhone frame width)
const FIGMA_BASE_HEIGHT = 844; // Figma design height (iPhone frame height)

/**
 * Get screen dimensions
 */
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('screen');

/**
 * SafeArea insets from initialWindowMetrics
 * Available synchronously without hooks
 */
const safeAreaInsets = initialWindowMetrics?.insets ?? {
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
};

/**
 * Calculate the actual usable height (excluding SafeArea on both platforms)
 * - iOS: Excludes notch (top) and home indicator (bottom) areas
 * - Android: Excludes status bar height
 */
const getUsableScreenHeight = (): number => {
  if (Platform.OS === 'ios') {
    // Subtract top (notch/status bar) and bottom (home indicator) safe areas
    return SCREEN_HEIGHT - safeAreaInsets.top - safeAreaInsets.bottom;
  }
  // Android: Subtract status bar height
  return SCREEN_HEIGHT - (StatusBar.currentHeight || 0);
};

/**
 * Calculate the actual usable width (excluding SafeArea on both platforms)
 * Useful for devices with side notches (landscape mode)
 */
const getUsableScreenWidth = (): number => {
  return SCREEN_WIDTH - safeAreaInsets.left - safeAreaInsets.right;
};

const USABLE_HEIGHT = getUsableScreenHeight();
const USABLE_WIDTH = getUsableScreenWidth();

/**
 * Scale factors for responsive calculations
 */
const widthScale = USABLE_WIDTH / FIGMA_BASE_WIDTH;
const heightScale = USABLE_HEIGHT / FIGMA_BASE_HEIGHT;

/**
 * Converts Figma width pixels to responsive width
 * @param figmaPx - Width value from Figma design
 * @returns Responsive width value for device
 *
 * @example
 * wp(16) // Returns scaled width based on device screen
 */
export const wp = (figmaPx: number): number => {
  return PixelRatio.roundToNearestPixel(figmaPx * widthScale);
};

/**
 * Converts Figma height pixels to responsive height
 * @param figmaPx - Height value from Figma design
 * @returns Responsive height value for device
 *
 * @example
 * hp(24) // Returns scaled height based on device screen
 */
export const hp = (figmaPx: number): number => {
  return PixelRatio.roundToNearestPixel(figmaPx * heightScale);
};

/**
 * Converts Figma font size to responsive font size
 * Uses width scale for consistency across devices
 * Includes moderate scaling to prevent extreme sizes on tablets
 *
 * @param figmaPx - Font size value from Figma design
 * @param factor - Optional scaling factor (default: 0.5 for moderate scaling)
 * @returns Responsive font size value for device
 *
 * @example
 * fp(16) // Returns scaled font size
 * fp(16, 0.3) // Returns less aggressively scaled font size
 */
export const fp = (figmaPx: number, factor: number = 0.5): number => {
  const scaledSize = figmaPx * widthScale;
  // Apply moderate scaling to prevent extreme font sizes on large/small devices
  const moderatedSize = figmaPx + (scaledSize - figmaPx) * factor;
  return PixelRatio.roundToNearestPixel(moderatedSize);
};

/**
 * Get width as percentage of usable screen width (excluding SafeArea)
 * @param percentage - Percentage of screen width (0-100)
 * @returns Width value
 *
 * @example
 * widthPercent(50) // Returns 50% of usable screen width
 */
export const widthPercent = (percentage: number): number => {
  return PixelRatio.roundToNearestPixel((USABLE_WIDTH * percentage) / 100);
};

/**
 * Get height as percentage of usable screen height (excluding SafeArea)
 * @param percentage - Percentage of screen height (0-100)
 * @returns Height value
 *
 * @example
 * heightPercent(50) // Returns 50% of usable screen height
 */
export const heightPercent = (percentage: number): number => {
  return PixelRatio.roundToNearestPixel((USABLE_HEIGHT * percentage) / 100);
};

/**
 * Responsive utility object with all functions and constants
 */
export const responsive = {
  wp,
  hp,
  fp,
  widthPercent,
  heightPercent,
  screenWidth: USABLE_WIDTH,
  screenHeight: USABLE_HEIGHT,
  rawScreenWidth: SCREEN_WIDTH,
  rawScreenHeight: SCREEN_HEIGHT,
  safeAreaInsets,
  figmaWidth: FIGMA_BASE_WIDTH,
  figmaHeight: FIGMA_BASE_HEIGHT,
  widthScale,
  heightScale,
} as const;

export default responsive;
