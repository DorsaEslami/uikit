/**
 * Utility functions for theme token management.
 * Provides token flattening and CSS variable application.
 */

/**
 * Converts a camelCase string to kebab-case for CSS variable names
 */
const toKebabCase = (str: string): string => {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
}

/**
 * Flattens a flat token object into CSS variable name-value pairs.
 * Since tokens are now flat (ColorTokens & RadiusTokens), this simply
 * converts keys to kebab-case and filters out undefined values.
 *
 * Example:
 * Input: { cardForeground: "red", radius: "0.5rem" }
 * Output: { "card-foreground": "red", "radius": "0.5rem" }
 *
 * @param obj - Flat token object to flatten
 * @returns Flattened object with CSS variable names as keys
 */
export const flattenThemeTokens = (
  obj: Record<string, string | number | undefined> | object
): Record<string, string> => {
  const result: Record<string, string> = {}
  for (const [key, value] of Object.entries(obj)) {
    if (value === undefined) continue
    const cssKey = toKebabCase(key)
    result[cssKey] = String(value)
  }
  return result
}

/**
 * Applies CSS variables to the document root using setProperty.
 * Only applies the provided variables - does not touch other CSS variables.
 * This allows partial overrides while maintaining CSS defaults for unchanged values.
 *
 * @param variables - Object with CSS variable names (without --) as keys and values
 * @param selector - Optional selector to apply variables to (defaults to :root)
 */
export const applyCssVariables = (
  variables: Record<string, string>,
  selector: string = ':root'
): void => {
  if (typeof document === 'undefined') return
  const element = selector === ':root' ? document.documentElement : document.querySelector(selector)
  if (!element || !(element instanceof HTMLElement)) return
  for (const [key, value] of Object.entries(variables)) {
    element.style.setProperty(`--${key}`, value)
  }
}
