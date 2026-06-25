import type { Meta, StoryObj } from '@storybook/react'
import { ThemeProvider, useTheme } from '../theme'
import type { ThemeName, DeepPartial, ThemeTokens } from '../theme'

const customLightTokens: DeepPartial<ThemeTokens> = {
  primary: 'oklch(71.4% 0.203 305.504)',
}

const customDarkTokens: DeepPartial<ThemeTokens> = {
  background: 'black',
  foreground: 'white',
  primary: 'oklch(43.2% 0.095 166.913)',
}

/**
 * Theme showcase demonstrating the token-driven theming system.
 * All colors, spacing, and other design values come from CSS variables.
 */
const ThemeShowcase = (): React.ReactElement => {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const handleThemeChange = () => {
    const newTheme: ThemeName = resolvedTheme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
  }
  return (
    <div className="min-w-[600px] space-y-8 p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Theme System Demo</h1>
        <button
          onClick={handleThemeChange}
          className="rounded-md bg-primary px-4 py-2 text-primary-foreground transition-colors duration-normal"
        >
          Current: {theme} (resolved: {resolvedTheme})
        </button>
      </div>
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Color Tokens</h2>
        <div className="grid grid-cols-4 gap-4">
          <ColorSwatch name="Primary" variable="--primary" />
          <ColorSwatch name="Secondary" variable="--secondary" />
          <ColorSwatch name="Muted" variable="--muted" />
          <ColorSwatch name="Accent" variable="--accent" />
          <ColorSwatch name="Destructive" variable="--destructive" />
          <ColorSwatch name="Border" variable="--border" />
          <ColorSwatch name="Input" variable="--input" />
          <ColorSwatch name="Ring" variable="--ring" />
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Surface Colors</h2>
        <div className="grid grid-cols-3 gap-4">
          <SurfaceSwatch name="Background" variable="--background" />
          <SurfaceSwatch name="Card" variable="--card" />
          <SurfaceSwatch name="Popover" variable="--popover" />
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Radius Tokens</h2>
        <div className="flex gap-4">
          <RadiusSwatch name="sm" variable="--radius-sm" />
          <RadiusSwatch name="md" variable="--radius-md" />
          <RadiusSwatch name="lg" variable="--radius-lg" />
          <RadiusSwatch name="xl" variable="--radius-xl" />
          <RadiusSwatch name="full" variable="--radius-full" />
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Shadow Tokens</h2>
        <div className="flex gap-6">
          <ShadowSwatch name="sm" variable="--shadow-sm" />
          <ShadowSwatch name="default" variable="--shadow-default" />
          <ShadowSwatch name="md" variable="--shadow-md" />
          <ShadowSwatch name="lg" variable="--shadow-lg" />
          <ShadowSwatch name="xl" variable="--shadow-xl" />
        </div>
      </section>
    </div>
  )
}

interface SwatchProps {
  name: string
  variable: string
}

const ColorSwatch = ({ name, variable }: SwatchProps): React.ReactElement => (
  <div className="space-y-2">
    <div className="h-16 w-full rounded-md" style={{ backgroundColor: `var(${variable})` }} />
    <div className="text-sm">
      <div className="font-medium text-foreground">{name}</div>
      <div className="font-mono text-xs text-muted-foreground">{variable}</div>
    </div>
  </div>
)

const SurfaceSwatch = ({ name, variable }: SwatchProps): React.ReactElement => (
  <div
    className="rounded-lg border border-border p-4"
    style={{ backgroundColor: `var(${variable})` }}
  >
    <div className="text-sm font-medium text-foreground">{name}</div>
    <div className="font-mono text-xs text-muted-foreground">{variable}</div>
  </div>
)

const RadiusSwatch = ({ name, variable }: SwatchProps): React.ReactElement => (
  <div className="space-y-2 text-center">
    <div className="h-16 w-16 bg-primary" style={{ borderRadius: `var(${variable})` }} />
    <div className="text-xs text-muted-foreground">{name}</div>
  </div>
)

const ShadowSwatch = ({ name, variable }: SwatchProps): React.ReactElement => (
  <div className="space-y-2 text-center">
    <div className="h-16 w-16 rounded-md bg-card" style={{ boxShadow: `var(${variable})` }} />
    <div className="text-xs text-muted-foreground">{name}</div>
  </div>
)

const meta: Meta<typeof ThemeShowcase> = {
  title: 'Theme/Showcase',
  component: ThemeShowcase,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <ThemeProvider
        lightThemeOverrides={customLightTokens}
        darkThemeOverrides={customDarkTokens}
        defaultTheme="light"
      >
        <div className="bg-background min-h-screen">
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof ThemeShowcase>

export const Default: Story = {}

export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <ThemeProvider
        lightThemeOverrides={customLightTokens}
        darkThemeOverrides={customDarkTokens}
        defaultTheme="dark"
      >
        <div className="bg-background min-h-screen">
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
}
