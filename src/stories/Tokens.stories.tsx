import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'

/**
 * Token documentation showcasing all available design tokens.
 * These tokens are the foundation of the design system and map to CSS variables in globals.css.
 */
const TokensShowcase = (): React.ReactElement => {
  const colorTokens = [
    { name: 'background', description: 'Main background color' },
    { name: 'foreground', description: 'Main foreground text color' },
    { name: 'card', description: 'Card background' },
    { name: 'card-foreground', description: 'Card text' },
    { name: 'popover', description: 'Popover background' },
    { name: 'popover-foreground', description: 'Popover text' },
    { name: 'primary', description: 'Primary action color' },
    { name: 'primary-foreground', description: 'Primary text' },
    { name: 'secondary', description: 'Secondary action color' },
    { name: 'secondary-foreground', description: 'Secondary text' },
    { name: 'muted', description: 'Muted background' },
    { name: 'muted-foreground', description: 'Muted text' },
    { name: 'accent', description: 'Accent color' },
    { name: 'accent-foreground', description: 'Accent text' },
    { name: 'destructive', description: 'Destructive action color' },
    { name: 'border', description: 'Border color' },
    { name: 'input', description: 'Input border color' },
    { name: 'ring', description: 'Focus ring color' },
    { name: 'chart-1', description: 'Chart color 1' },
    { name: 'chart-2', description: 'Chart color 2' },
    { name: 'chart-3', description: 'Chart color 3' },
    { name: 'chart-4', description: 'Chart color 4' },
    { name: 'chart-5', description: 'Chart color 5' },
    { name: 'sidebar', description: 'Sidebar background' },
    { name: 'sidebar-foreground', description: 'Sidebar text' },
    { name: 'sidebar-primary', description: 'Sidebar primary' },
    { name: 'sidebar-primary-foreground', description: 'Sidebar primary text' },
    { name: 'sidebar-accent', description: 'Sidebar accent' },
    { name: 'sidebar-accent-foreground', description: 'Sidebar accent text' },
    { name: 'sidebar-border', description: 'Sidebar border' },
    { name: 'sidebar-ring', description: 'Sidebar focus ring' },
  ]

  const radiusTokens = [
    { name: 'radius', description: 'Base radius' },
    { name: 'radius-sm', description: 'Small radius' },
    { name: 'radius-md', description: 'Medium radius' },
    { name: 'radius-lg', description: 'Large radius' },
    { name: 'radius-xl', description: 'Extra large radius' },
    { name: 'radius-2xl', description: '2X large radius' },
    { name: 'radius-3xl', description: '3X large radius' },
    { name: 'radius-4xl', description: '4X large radius' },
  ]

  return (
    <div className="min-w-[800px] space-y-12 p-8 bg-background">
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground">Color Tokens</h2>
        <p className="text-muted-foreground">
          Semantic color tokens that map to CSS variables in globals.css.
        </p>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {colorTokens.map((token) => (
            <div
              key={token.name}
              className="flex items-center gap-3 rounded-md border border-border p-3"
            >
              <div
                className="h-10 w-10 rounded-md border border-border"
                style={{ backgroundColor: `var(--${token.name})` }}
              />
              <div className="flex-1">
                <div className="font-mono text-sm text-primary">--{token.name}</div>
                <div className="text-xs text-muted-foreground">{token.description}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground">Radius Tokens</h2>
        <p className="text-muted-foreground">
          Border radius tokens for consistent rounded corners.
        </p>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {radiusTokens.map((token) => (
            <div
              key={token.name}
              className="flex flex-col items-center gap-3 rounded-md border border-border p-4"
            >
              <div
                className="h-16 w-16 bg-primary"
                style={{ borderRadius: `var(--${token.name})` }}
              />
              <div className="text-center">
                <div className="font-mono text-sm text-primary">--{token.name}</div>
                <div className="text-xs text-muted-foreground">{token.description}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

const meta: Meta<typeof TokensShowcase> = {
  title: 'Theme/Tokens',
  component: TokensShowcase,
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj<typeof TokensShowcase>

export const Default: Story = {}
