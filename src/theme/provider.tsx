'use client'

import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react'
import type { ReactNode } from 'react'
import type { ThemeName, DeepPartial, ThemeTokens } from './tokens'
import { setTheme as setThemeAttribute, applyThemeOverrides } from './generate-css-vars'

interface ThemeContextValue {
  theme: ThemeName
  setTheme: (theme: ThemeName) => void
  themeOverrides?: DeepPartial<ThemeTokens>
  resolvedTheme: ThemeName
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

interface ThemeProviderProps {
  children: ReactNode
  themeOverrides?: DeepPartial<ThemeTokens>
  lightThemeOverrides?: DeepPartial<ThemeTokens>
  darkThemeOverrides?: DeepPartial<ThemeTokens>
  defaultTheme?: ThemeName
  storageKey?: string
  enableSystem?: boolean
  disableTransitionOnChange?: boolean
}

const MEDIA_QUERY = '(prefers-color-scheme: dark)'

const getSystemTheme = (): ThemeName => {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia(MEDIA_QUERY).matches ? 'dark' : 'light'
}

/**
 * ThemeProvider component that manages theme state and CSS variable injection.
 * Supports light/dark modes, system preference detection, localStorage persistence,
 * and partial theme token overrides.
 *
 * CSS defaults from globals.css are used as the base layer.
 * Only overridden tokens are applied via runtime CSS variables using setProperty.
 * This ensures optimal performance and maintains CSS as the single source of truth.
 */
export const ThemeProvider = ({
  children,
  themeOverrides,
  lightThemeOverrides,
  darkThemeOverrides,
  defaultTheme = 'light',
  storageKey = 'ui-kit-theme',
  enableSystem = true,
  disableTransitionOnChange = false,
}: ThemeProviderProps): ReactNode => {
  const [theme, setThemeState] = useState<ThemeName>(() => {
    if (typeof window === 'undefined') return defaultTheme
    const stored = localStorage.getItem(storageKey)
    if (stored === 'system' && enableSystem) {
      return 'system'
    }
    return stored ?? defaultTheme
  })

  const [resolvedTheme, setResolvedTheme] = useState<ThemeName>(() => {
    if (theme === 'system') return getSystemTheme()
    return theme
  })

  useEffect(() => {
    const currentOverrides =
      resolvedTheme === 'dark'
        ? darkThemeOverrides || themeOverrides
        : resolvedTheme === 'light'
          ? lightThemeOverrides || themeOverrides
          : themeOverrides

    applyThemeOverrides(currentOverrides)
  }, [themeOverrides, lightThemeOverrides, darkThemeOverrides, resolvedTheme])

  useEffect(() => {
    const resolved = theme === 'system' ? getSystemTheme() : theme
    setResolvedTheme(resolved)
    const disableAnimation = disableTransitionOnChange ? document.createElement('style') : null
    if (disableAnimation) {
      disableAnimation.appendChild(
        document.createTextNode(
          '*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}'
        )
      )
      document.head.appendChild(disableAnimation)
    }
    setThemeAttribute(resolved)
    if (disableAnimation) {
      window.getComputedStyle(document.body)
      setTimeout(() => {
        document.head.removeChild(disableAnimation)
      }, 1)
    }
  }, [theme, disableTransitionOnChange])

  useEffect(() => {
    if (theme !== 'system') return
    const mediaQuery = window.matchMedia(MEDIA_QUERY)
    const handleChange = (): void => {
      setResolvedTheme(getSystemTheme())
      setThemeAttribute(getSystemTheme())
    }
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [theme])

  const setTheme = useCallback(
    (newTheme: ThemeName): void => {
      setThemeState(newTheme)
      if (typeof window !== 'undefined') {
        localStorage.setItem(storageKey, newTheme)
      }
    },
    [storageKey]
  )
  const contextValue = useMemo(
    (): ThemeContextValue => ({
      theme,
      setTheme,
      themeOverrides:
        resolvedTheme === 'dark'
          ? darkThemeOverrides || themeOverrides
          : lightThemeOverrides || themeOverrides,
      resolvedTheme,
    }),
    [theme, setTheme, themeOverrides, lightThemeOverrides, darkThemeOverrides, resolvedTheme]
  )
  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>
}

/**
 * Hook to access theme context values and controls.
 * Must be used within a ThemeProvider.
 */
export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

/**
 * Script to prevent flash of incorrect theme on initial load.
 * Should be placed in the head of the document.
 */
export const getThemeScript = (
  storageKey: string = 'ui-kit-theme',
  defaultTheme: ThemeName = 'light'
): string => {
  return `
    (function() {
      try {
        var theme = localStorage.getItem('${storageKey}') || '${defaultTheme}';
        if (theme === 'system') {
          theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        }
      } catch (e) {}
    })();
  `.trim()
}

/**
 * Gets the current theme from storage or system preference.
 * Useful for SSR scenarios.
 */
export const getInitialTheme = (
  storageKey: string = 'ui-kit-theme',
  defaultTheme: ThemeName = 'light'
): ThemeName => {
  if (typeof window === 'undefined') return defaultTheme
  const stored = localStorage.getItem(storageKey)
  if (stored === 'system') {
    return getSystemTheme()
  }
  return stored ?? defaultTheme
}
