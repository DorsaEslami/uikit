/**
 * Public Theme API
 *
 * This module exposes only the public-facing theme APIs that consuming
 * applications should use. Internal implementation details remain private.
 */

export { ThemeProvider, useTheme, getThemeScript, getInitialTheme } from './provider'

export type { ThemeTokens, ThemeName, ColorTokens, RadiusTokens, DeepPartial } from './tokens'
