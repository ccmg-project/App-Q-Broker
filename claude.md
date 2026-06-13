# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> This project was generated from the [Obytes React Native Template](https://github.com/obytes/react-native-template-obytes). The app is named **Q Broker** (bundle ID `com.qbroker`).

## Technology Stack

- **Expo SDK 54** with React Native 0.81.5 — managed workflow, no direct `android/` or `ios/` edits
- **TypeScript** with strict mode
- **Expo Router 6** — file-based routing (like Next.js pages)
- **Uniwind** (NativeWind fork) — Tailwind utility classes for React Native; use `tailwind-variants` (`tv`) for component variants
- **Zustand** — global state; wrap stores with `createSelectors` from `src/lib/utils.ts` for `.use.*` selector hooks
- **TanStack React Query** + **react-query-kit** — server state
- **TanStack Form + Zod** — type-safe forms
- **MMKV** — fast encrypted local storage via `src/lib/storage.tsx`
- **Jest + jest-expo + React Testing Library** — unit tests

## Commands

```bash
pnpm start              # Start dev server
pnpm ios / pnpm android # Run on platform
pnpm lint               # ESLint
pnpm lint:fix           # ESLint with auto-fix
pnpm type-check         # TypeScript check
pnpm test               # Run all tests
pnpm test:watch         # Watch mode
pnpm check-all          # lint + type-check + lint:translations + test

# Run a single test file
pnpm test -- src/lib/utils.test.ts

# Environment-specific dev
pnpm start:preview      # Run with preview env
pnpm ios:production     # Run on iOS with production env

# EAS builds
pnpm build:production:ios
pnpm build:production:android

# E2E (Maestro)
pnpm e2e-test           # Runs .maestro/ against com.qbroker.development
```

## Architecture

### Routing

`src/app/` uses Expo Router file-based routing:
- `_layout.tsx` — root layout; mounts all global providers (see Provider Hierarchy below)
- `(app)/_layout.tsx` — tab navigator with two tabs: `index` (Home) and `settings`
- `(app)/index.tsx` → `src/features/home/home-screen.tsx`
- `(app)/settings.tsx` → `src/features/settings/settings-screen.tsx`

New routes go in `src/app/`. Feature screens live in `src/features/[name]/` and are imported by route files.

### Provider Hierarchy

Defined in `src/app/_layout.tsx`:
```
GestureHandlerRootView
  └─ KeyboardProvider
       └─ ThemeProvider (react-navigation)
            └─ APIProvider (QueryClientProvider)
                 └─ BottomSheetModalProvider
                      └─ <app>
                           └─ FlashMessage (toast notifications)
```

### Environment Config

`env.ts` at the project root is the single source for all env vars. It validates with Zod and selects bundle IDs/schemes based on `EXPO_PUBLIC_APP_ENV` (`development` | `preview` | `production`). Import as `import Env from 'env'`. Add new variables to the Zod schema there and expose with `EXPO_PUBLIC_*` prefix.

### Theming

- Theme is persisted in MMKV under key `SELECTED_THEME`
- `loadSelectedTheme()` (called in root layout) restores the persisted theme on app start
- `useSelectedTheme()` — use only when selecting/displaying the theme setting
- `useUniwind()` — use for styling components based on current theme
- `withUniwind(Component)` — adds `className` prop support to third-party components (see `StyledSvg` in `src/components/ui/index.tsx`)

### i18n

- Languages: `en`, `vi` (Vietnamese). Translations in `src/translations/`
- `translate(key)` is memoized and type-safe; keys are `TxKeyPath` (auto-derived from `en.json` shape)
- Changing language triggers an app reload via `RNRestart` (native) or `window.location.reload()` (web)
- Add new languages by creating `src/translations/[lang].json` and registering in `src/lib/i18n/resources.ts`

### UI Components

All from `@/components/ui`. Components use `tailwind-variants` (`tv`) for styled variants — follow the same pattern when building new ones. Key utilities in `src/components/ui/utils.tsx`:
- `showError(axiosError)` — displays formatted API errors as toast
- `showErrorMessage(msg)` — simple danger toast
- Use `@shopify/flash-list` (`List` component) instead of `FlatList` for performance
- Use `expo-image` (`Image` component) instead of RN's `Image`

### Testing

Tests import from `@/lib/test-utils` (not directly from `@testing-library/react-native`). It provides a `render` pre-wrapped with `BottomSheetModalProvider` + `NavigationContainer`, and a `setup()` function for user-event tests.

## Key Rules

- **DO** use absolute imports: `@/components/ui/button`
- **DO** follow feature-based structure: `src/features/[name]/`
- **DO** use TanStack Form for forms (not react-hook-form)
- **DO** use MMKV storage for sensitive data (not AsyncStorage)
- **DO** prefix env vars with `EXPO_PUBLIC_*`; add to Zod schema in `env.ts`
- **DO NOT** modify `android/` or `ios/` directly (use Expo config plugins)
- **DO NOT** use `@testing-library/react-native` directly in tests; use `@/lib/test-utils`
