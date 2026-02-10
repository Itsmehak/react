/**
 * Format Utilities
 * Centralized formatting functions for currency, percentages, etc.
 */

/**
 * Format a number as currency (USD)
 * @param value - The number to format
 * @param showCents - Whether to show decimal places (default: true)
 * @returns Formatted currency string (e.g., "$1,234.56")
 */
export const formatCurrency = (value: number, showCents = true): string => {
  return `$${value.toLocaleString('en-US', {
    minimumFractionDigits: showCents ? 2 : 0,
    maximumFractionDigits: showCents ? 2 : 0,
  })}`;
};

/**
 * Format a number as percentage
 * @param value - The percentage value
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted percentage string (e.g., "12.34")
 */
export const formatPercent = (value: number, decimals = 2): string => {
  return Math.abs(value).toFixed(decimals);
};

/**
 * Format a number with sign prefix
 * @param value - The number
 * @returns String with + or - prefix
 */
export const formatWithSign = (value: number): string => {
  return value >= 0 ? `+${value}` : `${value}`;
};

