# @holdco/ui-kit

A production-grade, token-driven React UI Kit built with modern best practices for internal company use.

## Tech Stack

- **React 19** - Latest React with concurrent features
- **TypeScript** - Full type safety
- **Tailwind CSS v4** - Utility-first styling with CSS variables
- **Base UI & Radix UI** - Accessible primitives
- **shadcn/ui patterns** - Modern component architecture
- **tsup** - Fast bundling with tree-shaking support
- **Storybook** - Component development and documentation

## Features

- ✅ **51+ Production-Ready Components** - Complete UI component library
- ✅ **Tree-Shakable** - Import only what you need, reduce bundle size
- ✅ **Token-Driven Design** - All design values from CSS variables
- ✅ **Theme System** - Light/dark mode with runtime switching
- ✅ **SSR-Friendly** - Works with Next.js and other SSR frameworks
- ✅ **Accessible** - Built on Base UI and Radix UI primitives
- ✅ **Type-Safe** - Full TypeScript support with IntelliSense
- ✅ **RTL Support** - Persian/Farsi language support built-in
- ✅ **Performance Optimized** - Code splitting and lazy loading ready

## Installation

```bash
# Using pnpm (recommended)
pnpm add @holdco/ui-kit

# Using npm
npm install @holdco/ui-kit

# Using yarn
yarn add @holdco/ui-kit
```

## Quick Start

### 1. Import Styles

```tsx
// In your app entry point (e.g., _app.tsx or main.tsx)
import '@holdco/ui-kit/styles.css'
```

### 2. Wrap with ThemeProvider

```tsx
import { ThemeProvider } from '@holdco/ui-kit/theme'

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="app-theme">
      {/* Your app */}
    </ThemeProvider>
  )
}
```

### 3. Use Components

```tsx
import { Button } from '@holdco/ui-kit/button'
import { Card, CardHeader, CardTitle, CardContent } from '@holdco/ui-kit/card'

function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>عنوان کارت</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>کلیک کنید</Button>
      </CardContent>
    </Card>
  )
}
```

## Tree-Shaking & Bundle Optimization

This library is designed for optimal tree-shaking. Import only the components you need:

### ✅ Recommended: Individual Imports (Smallest Bundle)

```tsx
// Import only Button component - ~5KB
import { Button } from '@holdco/ui-kit/button'

// Import only Dialog components - ~15KB
import { Dialog, DialogContent, DialogTitle } from '@holdco/ui-kit/dialog'

// Import only what you need
import { Input } from '@holdco/ui-kit/input'
import { Label } from '@holdco/ui-kit/label'
```

### ❌ Not Supported: Barrel Imports

```tsx
// ❌ This will NOT work - barrel imports are disabled
import { Button, Dialog, Input } from '@holdco/ui-kit'

// ✅ Use individual imports instead
import { Button } from '@holdco/ui-kit/button'
import { Dialog } from '@holdco/ui-kit/dialog'
import { Input } from '@holdco/ui-kit/input'
```

### Bundle Size Comparison

| Import Method             | Bundle Size | Components       | Status           |
| ------------------------- | ----------- | ---------------- | ---------------- |
| Individual (`/button`)    | ~5-20KB     | Single component | ✅ Supported     |
| Barrel (`@holdco/ui-kit`) | N/A         | All components   | ❌ Not Supported |

## Available Components

All 51 components support individual imports for optimal bundle size:

### Layout & Structure

- `accordion` - Collapsible content sections
- `card` - Content container with header/footer
- `separator` - Visual divider
- `tabs` - Tabbed interface

### Forms & Inputs

- `button` - Interactive button with variants
- `input` - Text input field
- `textarea` - Multi-line text input
- `checkbox` - Checkbox input
- `radio-group` - Radio button group
- `select` - Dropdown select
- `switch` - Toggle switch
- `slider` - Range slider
- `input-otp` - OTP code input
- `date-picker` - Date selection
- `calendar` - Calendar component
- `combobox` - Searchable select
- `field` - Form field wrapper
- `label` - Form label

### Navigation

- `breadcrumb` - Navigation breadcrumbs
- `menubar` - Menu bar
- `navigation-menu` - Navigation menu
- `pagination` - Page navigation
- `sidebar` - Sidebar navigation
- `command` - Command palette

### Overlays & Dialogs

- `dialog` - Modal dialog
- `alert-dialog` - Alert/confirm dialog
- `drawer` - Slide-out drawer
- `sheet` - Side sheet
- `popover` - Popover overlay
- `tooltip` - Tooltip
- `hover-card` - Hover card
- `context-menu` - Right-click menu
- `dropdown-menu` - Dropdown menu

### Feedback & Display

- `alert` - Alert message
- `badge` - Status badge
- `progress` - Progress bar
- `skeleton` - Loading skeleton
- `spinner` - Loading spinner
- `sonner` - Toast notifications
- `empty` - Empty state

### Data Display

- `table` - Data table
- `chart` - Charts (Recharts)
- `carousel` - Image carousel
- `lightbox` - Image lightbox with zoom/video

### Utilities

- `button-group` - Button grouping
- `toggle` - Toggle button
- `toggle-group` - Toggle button group
- `scroll-area` - Custom scrollbar
- `icon` - Icon component
- `item` - List item
- `direction` - RTL/LTR provider
- `theme` - Theme provider

### Hooks

- `hooks/use-mobile` - Mobile detection hook

## Usage Examples

### Form Example

```tsx
import { Button } from '@holdco/ui-kit/button'
import { Input } from '@holdco/ui-kit/input'
import { Label } from '@holdco/ui-kit/label'
import { Card, CardHeader, CardTitle, CardContent } from '@holdco/ui-kit/card'

function LoginForm() {
  return (
    <Card className="w-[400px]">
      <CardHeader>
        <CardTitle>ورود به حساب کاربری</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">ایمیل</Label>
          <Input id="email" type="email" placeholder="email@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">رمز عبور</Label>
          <Input id="password" type="password" />
        </div>
        <Button className="w-full">ورود</Button>
      </CardContent>
    </Card>
  )
}
```

### Dialog Example

```tsx
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@holdco/ui-kit/dialog'
import { Button } from '@holdco/ui-kit/button'

function MyDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>باز کردن دیالوگ</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>عنوان دیالوگ</DialogTitle>
        </DialogHeader>
        <p>محتوای دیالوگ در اینجا قرار می‌گیرد</p>
      </DialogContent>
    </Dialog>
  )
}
```

### Table Example

```tsx
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@holdco/ui-kit/table'

function DataTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>نام</TableHead>
          <TableHead>ایمیل</TableHead>
          <TableHead>وضعیت</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>علی رضایی</TableCell>
          <TableCell>ali@example.com</TableCell>
          <TableCell>فعال</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}
```

## Development

```bash
# Install dependencies
pnpm install

# Start Storybook
pnpm dev

# Build library
pnpm build

# Type check
pnpm typecheck

# Lint
pnpm lint
```

## Theming Architecture

### Token-Based Styling

All design values are driven by CSS variables:

```tsx
// ✅ GOOD - Token-based
className = 'bg-[var(--color-primary)] rounded-[var(--radius-md)]'

// ❌ BAD - Hardcoded values
className = 'bg-blue-500 rounded-lg'
```

### Theme Switching

Theme switching is handled via `data-theme` attribute:

```ts
// Runtime theme switching
document.documentElement.dataset.theme = 'dark'
```

### Available Tokens

- **Colors** - `--color-primary`, `--color-secondary`, `--color-muted`, etc.
- **Spacing** - `--spacing-1` through `--spacing-96`
- **Radius** - `--radius-sm`, `--radius-md`, `--radius-lg`, etc.
- **Shadows** - `--shadow-sm`, `--shadow-md`, `--shadow-lg`, etc.
- **Typography** - Font families, sizes, weights
- **Transitions** - Duration and timing functions
- **Z-Index** - Layering scale
- **Focus** - Focus ring styles

## SSR Support

For SSR frameworks like Next.js, prevent flash of incorrect theme:

```tsx
import { getThemeScript } from '@holdco/ui-kit/theme'

// In your _document.tsx or layout
;<script dangerouslySetInnerHTML={{ __html: getThemeScript() }} />
```

## Publishing (Internal Use)

This package is published to the company's private npm registry:

```bash
# Build and verify
pnpm build
pnpm typecheck
pnpm lint

# Publish to private registry
pnpm publish

# Or use the prepublishOnly script (runs automatically)
# It will run typecheck, lint, and build before publishing
```

### Registry Configuration

The package is configured to publish to:

```
https://git.sainadev.ir/api/packages/infra/npm/
```

Make sure you're authenticated with the registry before publishing.

## Performance Tips

1. **Use Individual Imports**: Always import components individually to benefit from tree-shaking
2. **Lazy Load Heavy Components**: Use React.lazy() for components like Chart, Lightbox, Calendar
3. **CSS Import Once**: Import styles.css only once in your app entry point
4. **Peer Dependencies**: React and React-DOM are peer dependencies - not bundled

## TypeScript Support

Full TypeScript support with IntelliSense:

```tsx
import type { ButtonProps } from '@holdco/ui-kit/button'
import type { CardProps } from '@holdco/ui-kit/card'

// All component props are fully typed
const MyButton: React.FC<ButtonProps> = (props) => {
  return <Button {...props} />
}
```

## RTL Support

Built-in RTL support for Persian/Farsi:

```tsx
import { DirectionProvider } from '@holdco/ui-kit/direction'

function App() {
  return <DirectionProvider dir="rtl">{/* Your Persian app */}</DirectionProvider>
}
```

## License

MIT

## Support

For internal company support, contact the infrastructure team.
