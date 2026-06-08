# 📁 Project Structure Guide

This document provides a detailed breakdown of the project folder structure and explains the purpose of each directory.

## 📊 Directory Tree

```
react-native/
├── src/                          # Source code
│   ├── app/                      # Routes (Expo Router)
│   ├── features/                 # Feature modules
│   ├── components/               # Reusable components
│   ├── lib/                      # Utilities & configurations
│   ├── translations/             # i18n language files
│   └── global.css                # TailwindCSS configuration
├── assets/                       # Static assets
├── docs/                         # Documentation (this folder)
├── app.config.ts                 # Expo configuration
├── env.ts                        # Environment configuration
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript configuration
├── jest.config.js                # Jest testing configuration
└── ... (other config files)
```

---

## 🗂️ Detailed Folder Structure

### `src/` - Source Code Directory

This is where all your application code lives.

```
src/
├── app/                          # File-based routing (Expo Router)
├── features/                     # Feature-specific modules
├── components/                   # Reusable UI components
├── lib/                          # Core utilities & configurations
├── translations/                 # Internationalization files
└── global.css                    # Global styles & TailwindCSS config
```

---

## 📍 Folder Breakdown

### 1. `src/app/` - Expo Router Routes

**Purpose:** Contains all route definitions using Expo Router's file-based routing system.

**Structure:**
```
src/app/
├── _layout.tsx                   # Root layout wrapper
├── [...messing].tsx              # Catch-all for unmatched routes
├── +html.tsx                     # Web-specific HTML wrapper
└── (app)/                        # App group (organized by parentheses)
    ├── _layout.tsx               # App layout
    ├── index.tsx                 # Home screen (/)
    └── settings.tsx              # Settings screen (/settings)
```

**Key Files:**
- `_layout.tsx` - Defines the root layout, navigation structure, and context providers
- `index.tsx` - Your app's home screen (main entry point)
- `settings.tsx` - Settings page
- `[...messing].tsx` - Handles 404 and undefined routes

**How It Works:**
- Folder names become route paths
- `index.tsx` becomes the route index
- `_layout.tsx` defines layout and children rendering
- Routes inside `(app)` group are organized without affecting URL structure

**Example URL Mapping:**
```
File: src/app/(app)/index.tsx          → Route: /
File: src/app/(app)/settings.tsx       → Route: /settings
```

---

### 2. `src/features/` - Feature Modules

**Purpose:** Organize code by features. Each feature is self-contained with its own components, hooks, and API calls.

**Structure:**
```
src/features/
├── home/                         # Home feature
│   ├── home-screen.tsx           # Main screen component
│   ├── components/               # Feature-specific components
│   ├── hooks/                    # Feature-specific hooks
│   ├── services/                 # API services
│   └── store/                    # Feature state management
├── settings/                     # Settings feature
│   ├── settings-screen.tsx       # Main screen component
│   ├── components/               # Feature-specific components
│   │   ├── language-item.tsx
│   │   ├── settings-container.tsx
│   │   ├── settings-item.tsx
│   │   └── theme-item.tsx
│   └── (hooks, services, store as needed)
└── auth/                         # Authentication feature (if added)
    ├── screens/
    ├── components/
    └── ...
```

**What Each File/Folder Does:**
- `*-screen.tsx` - Main screen component for the feature
- `components/` - Reusable components used only in this feature
- `hooks/` - Custom hooks specific to this feature
- `services/` - API calls and backend integration
- `store/` - Feature-specific state (Zustand stores)

**When to Create a New Feature:**
✅ Large, distinct functionality (auth, feed, profile)
✅ Has multiple screens and components
✅ Own API calls and data management

---

### 3. `src/components/ui/` - Reusable UI Components

**Purpose:** Contains shared, reusable UI components used across multiple features.

**Structure:**
```
src/components/ui/
├── button.tsx                    # Button component
├── input.tsx                     # Text input component
├── checkbox.tsx                  # Checkbox component
├── modal.tsx                     # Modal dialog
├── select.tsx                    # Dropdown/select
├── text.tsx                      # Text component
├── image.tsx                     # Image component
├── list.tsx                      # List/FlatList wrapper
├── progress-bar.tsx              # Progress indicator
├── form-utils.ts                 # Form helper utilities
├── utils.tsx                     # General utilities
├── use-theme-config.tsx          # Theme configuration hook
├── focus-aware-status-bar.tsx    # Status bar wrapper
├── modal-keyboard-aware-scroll-view.tsx  # Modal with keyboard handling
├── colors.js                     # Color palette
├── index.tsx                     # Exports all components
└── icons/                        # Icon components
    ├── arrow-right.tsx
    ├── caret-down.tsx
    ├── feed.tsx
    ├── home.tsx
    ├── language.tsx
    ├── settings.tsx
    ├── style.tsx
    └── index.tsx
```

**Best Practices:**
- ✅ Use for components shared across features
- ✅ Export from `index.tsx` for easy imports
- ✅ Style with TailwindCSS/NativeWind classes
- ✅ Make them flexible with props
- ❌ Don't put feature-specific components here

**Example Usage:**
```typescript
import { Button, Input, Modal } from '@/components/ui'
```

---

### 4. `src/lib/` - Utilities & Core Configurations

**Purpose:** Shared utilities, hooks, and configurations used across the entire app.

**Structure:**
```
src/lib/
├── api/                          # API client configuration
│   ├── client.tsx                # Axios/fetch client setup
│   ├── provider.tsx              # React Query provider
│   ├── utils.tsx                 # API utility functions
│   └── index.ts                  # Exports
├── hooks/                        # Global custom hooks
│   ├── use-is-first-time.tsx     # Check if first app launch
│   ├── use-selected-theme.tsx    # Theme selection hook
│   └── index.tsx                 # Exports
├── i18n/                         # Internationalization (i18n)
│   ├── index.tsx                 # i18n setup
│   ├── resources.ts              # Language resources
│   ├── types.ts                  # Type definitions
│   ├── utils.tsx                 # i18n utilities
│   └── react-i18next.d.ts        # Type declarations
├── storage.tsx                   # MMKV encrypted storage
├── utils.ts                      # General utility functions
└── test-utils.tsx                # Testing utilities
```

**What Each Module Does:**

#### `api/`
- **client.tsx** - Configures the HTTP client (Axios/fetch)
- **provider.tsx** - React Query setup and configuration
- **utils.tsx** - Helper functions for API calls (error handling, etc.)

#### `hooks/`
- Custom hooks that can be used anywhere in the app
- Examples: theme selection, first launch detection
- Examples: auth state, user preferences

#### `i18n/`
- **index.tsx** - Initializes i18n configuration
- **resources.ts** - Imports language files
- **types.ts** - Type definitions for translations
- Supports multiple languages (en.json, vi.json, etc.)

#### `storage.tsx`
- Encrypted local storage using MMKV
- Used for sensitive data (tokens, passwords)

#### `utils.ts`
- General utility functions
- Helpers that don't fit other categories

---

### 5. `src/translations/` - Internationalization (i18n)

**Purpose:** Contains language files for multilingual support.

**Structure:**
```
src/translations/
├── en.json                       # English translations
└── vi.json                       # Vietnamese translations
```

**How to Add a New Language:**
1. Create a new file: `src/translations/[lang].json`
2. Add translations following the same structure as existing files
3. Register in `src/lib/i18n/resources.ts`

**Example (en.json):**
```json
{
  "home": {
    "title": "Welcome",
    "subtitle": "Hello User"
  },
  "settings": {
    "language": "Language",
    "theme": "Theme"
  }
}
```

---

### 6. `src/global.css` - TailwindCSS Configuration

**Purpose:** Global styles and TailwindCSS configuration.

**Contains:**
- Tailwind directives (`@tailwind`)
- Global CSS variables
- Custom theme extensions
- Custom utilities

**Usage in Components:**
```typescript
<View className="flex flex-1 items-center justify-center bg-white">
  <Text className="text-lg font-bold text-gray-900">Hello</Text>
</View>
```

---

## 🎯 Root Level Files

### Configuration Files

| File | Purpose |
|------|---------|
| `env.ts` | Environment variables, API URLs, app IDs |
| `app.config.ts` | Expo app configuration, build settings |
| `tsconfig.json` | TypeScript configuration |
| `jest.config.js` | Jest testing configuration |
| `babel.config.js` | Babel transpiler configuration |
| `metro.config.js` | Metro bundler configuration |
| `eslint.config.mjs` | ESLint rules for code quality |

### Important Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies and scripts |
| `pnpm-lock.yaml` | Locked dependency versions |
| `.gitignore` | Files to exclude from git |

---

## 📊 Import Aliases

The project uses absolute imports with the `@/` alias:

```typescript
// ✅ Good
import { Button } from '@/components/ui'
import { useAuth } from '@/features/auth/hooks'
import { api } from '@/lib/api'

// ❌ Avoid
import { Button } from '../../../components/ui'
import { useAuth } from '../../features/auth/hooks'
```

This alias is configured in `tsconfig.json`:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

---

## 🚀 Adding New Features

### Step 1: Create Feature Folder
```bash
mkdir -p src/features/[feature-name]/{components,hooks,services,store}
```

### Step 2: Create Main Screen
```typescript
// src/features/[feature-name]/[feature-name]-screen.tsx
import { View } from 'react-native'
import { Text } from '@/components/ui'

export function FeatureName Screen() {
  return (
    <View className="flex-1">
      <Text>Feature Screen</Text>
    </View>
  )
}
```

### Step 3: Add Route (if needed)
```typescript
// src/app/(app)/feature-name.tsx
export { FeatureNameScreen as default } from '@/features/[feature-name]'
```

### Step 4: Add Components & Hooks
- Create components in `src/features/[feature-name]/components/`
- Create hooks in `src/features/[feature-name]/hooks/`
- Create API calls in `src/features/[feature-name]/services/`

---

## 📝 Notes on Architecture

### ✅ Do's
- ✅ Keep features modular and self-contained
- ✅ Use shared UI components from `@/components/ui`
- ✅ Store API calls in feature services
- ✅ Use Zustand for global state
- ✅ Use TanStack Form for form handling
- ✅ Use MMKV for sensitive data storage
- ✅ Use absolute imports (`@/`)

### ❌ Don'ts
- ❌ Don't nest features inside features
- ❌ Don't put feature-specific code in global components
- ❌ Don't use AsyncStorage for sensitive data (use MMKV)
- ❌ Don't modify `ios/` or `android/` directly
- ❌ Don't use relative imports

---

## 🔗 Related Documentation

- [GETTING_STARTED.md](./GETTING_STARTED.md) - Setup instructions
- [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) - Development patterns
- [COMMANDS.md](./COMMANDS.md) - Available scripts

**Last Updated:** 2026-06-05
