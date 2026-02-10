import { StyleSheet } from 'react-native';
import { fp, hp, wp } from '../utils';
import { FONTS } from '../constants/fonts';
import {  palette } from './colors';

export const globalStyles = StyleSheet.create({
  // Layout
  flex: {
    flex: 1,
  },
  flexGrow: {
    flexGrow: 1,
  },
  row: {
    flexDirection: 'row',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  justifyCenter: {
    justifyContent: 'center',
  },
  alignCenter: {
    alignItems: 'center',
  },

  // Common Screen Patterns
  screenContent: {
    paddingTop: hp(24),
    paddingHorizontal: wp(16),
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: hp(24),
    paddingHorizontal: wp(16),
    paddingBottom: hp(20),
  },

  // Button Container (bottom-fixed buttons)
  buttonContainerFlex: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: hp(12),
  },
  buttonContainerStatic: {
    justifyContent: 'flex-end',
    paddingBottom: hp(24),
  },

  // Input Container
  inputContainer: {
    marginTop: hp(32),
  },

  // Divider Container
  dividerContainer: {
    marginVertical: hp(24),
  },

  // Option Row (icon + text pattern)
  optionRow: {
    marginTop: hp(24),
  },
});

// Typography styles - use with spread operator
export const typography = StyleSheet.create({
  // Headings
  h1: {
    fontSize: fp(32),
    fontWeight: '600',
    fontFamily: FONTS.FunnelDisplay,
  },
  h2: {
    fontSize: fp(28),
    fontWeight: '600',
    fontFamily: FONTS.FunnelDisplay,
  },
  h3: {
    fontSize: fp(24),
    fontWeight: '600',
    fontFamily: FONTS.FunnelDisplay,
  },
  h4: {
    fontSize: fp(20),
    fontWeight: '700',
    fontFamily: FONTS.FunnelDisplay,
  },

  // Body text
  body: {
    fontSize: fp(16),
    fontWeight: '400',
    fontFamily: FONTS.DMSans,
  },
  bodyMedium: {
    fontSize: fp(16),
    fontWeight: '500',
    fontFamily: FONTS.DMSans,
  },
  bodySemibold: {
    fontSize: fp(16),
    fontWeight: '600',
    fontFamily: FONTS.DMSans,
  },

  // Small text
  small: {
    fontSize: fp(14),
    fontWeight: '400',
    fontFamily: FONTS.DMSans,
  },
  smallMedium: {
    fontSize: fp(14),
    fontWeight: '500',
    fontFamily: FONTS.DMSans,
  },
  smallSemibold: {
    fontSize: fp(14),
    fontWeight: '600',
    fontFamily: FONTS.DMSans,
  },

  // Caption
  caption: {
    fontSize: fp(12),
    fontWeight: '500',
    fontFamily: FONTS.DMSans,
  },

  // Link text
  link: {
    fontSize: fp(14),
    fontWeight: '600',
    fontFamily: FONTS.DMSans,
    color: palette.primary,
  },

  // Centered text
  textCenter: {
    textAlign: 'center',
  },
});

// Common spacing values
export const spacing = {
  xs: hp(4),
  sm: hp(8),
  md: hp(16),
  lg: hp(24),
  xl: hp(32),
  xxl: hp(48),
} as const;

// Common component styles - use with spread operator
export const commonStyles = StyleSheet.create({
  // Benefits/Info card container
  benefitsContainer: {
    marginHorizontal: wp(16),
    paddingHorizontal: wp(16),
    paddingVertical: hp(24),
    backgroundColor: palette.lightBackground,
    borderRadius: wp(16),
    gap: hp(16),
  },

  // Benefit row with dot
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Small indicator dot
  dot: {
    width: wp(6),
    height: wp(6),
    borderRadius: wp(3),
    backgroundColor: palette.lightBackground,
    marginRight: wp(12),
  },

  // Status dot (larger)
  statusDot: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    marginRight: wp(8),
  },

  // Secondary/Skip button margin
  skipButton: {
    marginTop: hp(12),
  },

  // Loading container overlay
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.lightBackground,
  },

  // Centered loading container
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Error container
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: wp(24),
  },

  // Error text
  errorText: {
    textAlign: 'center',
    marginBottom: hp(16),
  },

  // Header with close button pattern
  headerWithClose: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(16),
    paddingVertical: hp(12),
    borderBottomWidth: 1,
    borderBottomColor: palette.lightBackground
  },

  // Placeholder for header alignment
  headerPlaceholder: {
    width: wp(32),
  },

  // Touch area for icon buttons
  iconButton: {
    padding: wp(8),
  },

  // Section header (title + "See All" pattern)
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // Section title
  sectionTitle: {
    fontSize: fp(20),
    fontWeight: '700',
    fontFamily: FONTS.FunnelDisplay,
    color: palette.white,
  },

  // "See All" link text
  seeAllLink: {
    fontSize: fp(14),
    fontWeight: '600',
    fontFamily: FONTS.DMSans,
    color: palette.primary,
  },

  // Border separator (top)
  borderSeparatorTop: {
    borderTopWidth: 2,
    borderTopColor: palette.lightBackground,
  },

  // Border separator (bottom)
  borderSeparatorBottom: {
    borderBottomWidth: 2,
    borderBottomColor: palette.lightBackground,
  },

  // Section container with border
  sectionWithBorder: {
    paddingTop: hp(32),
    borderTopWidth: 2,
    borderTopColor: palette.lightBackground,
  },
});
