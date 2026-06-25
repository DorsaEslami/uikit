import type { ThemeConfig, ThemeTokens, DeepPartial } from './tokens'
import { flattenThemeTokens } from './utils'

/**
 * Generates CSS variable declarations from theme tokens.
 * Uses the generic flattenThemeTokens utility for scalability.
 */
export const generateCssVarsFromTokens = (
  tokens: ThemeTokens | DeepPartial<ThemeTokens>
): Record<string, string> => {
  return flattenThemeTokens(tokens)
}

/**
 * Generates a CSS string with all variables for a theme
 */
export const generateThemeCss = (theme: ThemeConfig): string => {
  const vars = generateCssVarsFromTokens(theme.tokens)
  const cssVars = Object.entries(vars)
    .map(([key, value]) => `  --${key}: ${value};`)
    .join('\n')
  return cssVars
}

/**
 * Generates CSS for multiple themes using data-theme attribute selector
 */
export const generateAllThemesCss = (themes: ThemeConfig[]): string => {
  const cssBlocks: string[] = []
  for (const theme of themes) {
    const selector = theme.name === 'light' ? ':root' : `[data-theme="${theme.name}"]`
    const vars = generateThemeCss(theme)
    cssBlocks.push(`${selector} {\n${vars}\n}`)
  }
  return cssBlocks.join('\n\n')
}

/**
 * Injects theme CSS variables into the document head.
 * This is useful for runtime theme registration.
 * @deprecated Use applyThemeOverrides for runtime CSS variable injection instead.
 */
export const injectThemeCss = (themes: ThemeConfig[]): void => {
  if (typeof document === 'undefined') return
  const existingStyle = document.getElementById('ui-kit-theme-vars')
  if (existingStyle) {
    existingStyle.remove()
  }
  const style = document.createElement('style')
  style.id = 'ui-kit-theme-vars'
  style.textContent = generateAllThemesCss(themes)
  document.head.appendChild(style)
}

// Track previously applied overrides to clear them on theme switch
const previousOverrides: Set<string> = new Set()

/**
 * Applies partial theme token overrides using runtime CSS variables.
 * Only overridden values are applied - unchanged values use CSS defaults.
 * This is the recommended approach for theme customization.
 *
 * @param tokenOverrides - Partial theme tokens to override
 */
export const applyThemeOverrides = (tokenOverrides: DeepPartial<ThemeTokens> | undefined): void => {
  if (typeof document === 'undefined') return

  // Clear all previously applied overrides by removing inline styles
  for (const key of previousOverrides) {
    document.documentElement.style.removeProperty(`--${key}`)
  }
  previousOverrides.clear()

  // If no overrides provided, we're done (will use CSS defaults)
  if (!tokenOverrides) return

  const flattenedVars = generateCssVarsFromTokens(tokenOverrides)

  // Apply new overrides and track them
  for (const [key, value] of Object.entries(flattenedVars)) {
    document.documentElement.style.setProperty(`--${key}`, value)
    previousOverrides.add(key)
  }
}

/**
 * Sets the active theme by updating the dark class
 */
export const setTheme = (themeName: string): void => {
  if (typeof document === 'undefined') return
  if (themeName === 'light') {
    document.documentElement.classList.remove('dark')
  } else if (themeName === 'dark') {
    document.documentElement.classList.add('dark')
  }
}
