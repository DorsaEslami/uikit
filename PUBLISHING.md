# Publishing Guide - @holdco/ui-kit

This guide explains how to publish the UI Kit to the company's private npm registry.

## Pre-Publishing Checklist

Before publishing, ensure:

- [ ] All TypeScript errors are resolved (`pnpm typecheck`)
- [ ] All ESLint warnings are fixed (`pnpm lint`)
- [ ] Build completes successfully (`pnpm build`)
- [ ] Version number is updated in `package.json`
- [ ] CHANGELOG is updated (if applicable)
- [ ] All tests pass (if applicable)

## Build Configuration

The package uses `tsup` for building with the following optimizations:

### Tree-Shaking
- ✅ **Enabled** - Code splitting for each component
- ✅ **Individual exports** - All 51 components have separate entry points
- ✅ **External dependencies** - All peer and runtime deps are externalized

### Bundle Optimization
- **Format**: ESM only (modern bundlers)
- **Sourcemaps**: Disabled for production (reduces package size)
- **Minification**: Disabled (consumer bundlers handle this)
- **Code splitting**: Enabled for optimal tree-shaking

### Output Structure
```
dist/
  ├── index.js                    # Main entry (barrel export)
  ├── index.d.ts                  # Type definitions
  ├── components/
  │   ├── button/
  │   │   ├── index.js           # Button component
  │   │   └── index.d.ts         # Button types
  │   ├── card/
  │   │   ├── index.js
  │   │   └── index.d.ts
  │   └── ... (49 more components)
  ├── theme/
  │   ├── index.js
  │   └── index.d.ts
  ├── utils/
  │   ├── index.js
  │   └── index.d.ts
  ├── hooks/
  │   ├── use-mobile.js
  │   └── use-mobile.d.ts
  ├── styles.css                 # Compiled CSS with Tailwind
  └── assets/                    # Icon fonts and assets
```

## Publishing Steps

### 1. Update Version

```bash
# Patch version (0.1.0 -> 0.1.1)
npm version patch

# Minor version (0.1.0 -> 0.2.0)
npm version minor

# Major version (0.1.0 -> 1.0.0)
npm version major
```

### 2. Build and Verify

```bash
# Clean build
pnpm build

# Verify TypeScript
pnpm typecheck

# Verify ESLint
pnpm lint

# Check bundle size (optional)
du -sh dist
```

### 3. Publish to Registry

```bash
# Publish (prepublishOnly script runs automatically)
pnpm publish

# The prepublishOnly script will:
# 1. Run typecheck
# 2. Run lint
# 3. Run build
# 4. Publish to private registry
```

### 4. Verify Publication

```bash
# Check if package is available
pnpm view @holdco/ui-kit

# Install in a test project
pnpm add @holdco/ui-kit
```

## Registry Configuration

The package is configured to publish to the company's private registry:

```json
{
  "publishConfig": {
    "access": "restricted",
    "registry": "https://git.sainadev.ir/api/packages/infra/npm/"
  }
}
```

### Authentication

Before publishing, ensure you're authenticated:

```bash
# Set registry
npm config set registry https://git.sainadev.ir/api/packages/infra/npm/

# Login (if required)
npm login --registry=https://git.sainadev.ir/api/packages/infra/npm/
```

## Package Size Optimization

### Current Package Size
- **Total**: ~2-3MB (including all components + CSS + assets)
- **Per Component**: ~5-20KB (when imported individually)

### What's Included
- ✅ Compiled JavaScript (ESM)
- ✅ TypeScript definitions (.d.ts)
- ✅ Compiled CSS (with Tailwind)
- ✅ Icon assets

### What's Excluded (via .npmignore)
- ❌ Source files (src/)
- ❌ Storybook files (.storybook/, *.stories.tsx)
- ❌ Config files (tsup.config.ts, vite.config.ts, etc.)
- ❌ Development dependencies
- ❌ Tests and documentation

## Tree-Shaking Verification

To verify tree-shaking works correctly:

### Test Project Setup
```bash
# Create test project
mkdir test-ui-kit && cd test-ui-kit
pnpm init
pnpm add @holdco/ui-kit react react-dom
```

### Test Individual Import
```tsx
// Import only Button - should be ~5-10KB
import { Button } from '@holdco/ui-kit/button'

function App() {
  return <Button>Test</Button>
}
```

### Build and Check Size
```bash
# Build with your bundler (Vite, Next.js, etc.)
pnpm build

# Check bundle size
# Should see only Button component code, not entire library
```

## Troubleshooting

### Build Fails
```bash
# Clear dist and rebuild
rm -rf dist
pnpm build
```

### Type Errors
```bash
# Check TypeScript errors
pnpm typecheck

# Fix errors in source files
# Re-run build
```

### Publish Fails
```bash
# Check authentication
npm whoami --registry=https://git.sainadev.ir/api/packages/infra/npm/

# Check version doesn't already exist
pnpm view @holdco/ui-kit versions

# Ensure version is bumped
npm version patch
```

### Large Bundle Size in Consumer App
```bash
# ✅ Use individual imports
import { Button } from '@holdco/ui-kit/button'

# ❌ Avoid barrel imports
import { Button } from '@holdco/ui-kit'
```

## Performance Benchmarks

### Import Performance
| Import Method | Bundle Size | Load Time |
|--------------|-------------|-----------|
| Individual component | ~5-20KB | Fast |
| 5 components | ~50-100KB | Fast |
| 10 components | ~100-200KB | Medium |
| Barrel import (all) | ~500KB+ | Slow |

### Recommendations
1. Always use individual imports for production
2. Lazy load heavy components (Chart, Lightbox, Calendar)
3. Import CSS only once in app entry
4. Use code splitting for routes

## Version History

- **0.1.0** - Initial release with 51 components
  - Tree-shaking support
  - TypeScript definitions
  - RTL support
  - Theme system

## Support

For publishing issues or questions, contact the infrastructure team.
