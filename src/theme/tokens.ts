/**
 * Design token type definitions for the UI Kit theming system.
 * All tokens are semantic and map to CSS variables at runtime.
 */

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object
    ? T[P] extends Array<infer U>
      ? Array<DeepPartial<U>>
      : DeepPartial<T[P]>
    : T[P]
}

export interface ColorTokens {
  background: string
  foreground: string
  card: string
  'card-foreground': string
  popover: string
  'popover-foreground': string
  primary: string
  'primary-foreground': string
  secondary: string
  'secondary-foreground': string
  muted: string
  'muted-foreground': string
  accent: string
  'accent-foreground': string
  destructive: string
  'destructive-foreground'?: string
  border: string
  input: string
  ring: string
  'chart-1'?: string
  'chart-2'?: string
  'chart-3'?: string
  'chart-4'?: string
  'chart-5'?: string
  sidebar: string
  'sidebar-foreground': string
  'sidebar-primary': string
  'sidebar-primary-foreground': string
  'sidebar-accent': string
  'sidebar-accent-foreground': string
  'sidebar-border': string
  'sidebar-ring': string
}

export interface RadiusTokens {
  radius: string
  'radius-sm'?: string
  'radius-md'?: string
  'radius-lg'?: string
  'radius-xl'?: string
  'radius-2xl'?: string
  'radius-3xl'?: string
  'radius-4xl'?: string
}

export type ThemeTokens = ColorTokens & Partial<RadiusTokens>

export interface ThemeConfig {
  name: string
  tokens: ThemeTokens
}

export type ThemeName = 'light' | 'dark' | (string & Record<never, never>)
