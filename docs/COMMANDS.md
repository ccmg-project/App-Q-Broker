# 📋 Commands Reference

Complete reference of all available npm scripts in the project.

## Quick Reference

| Command | Purpose | Environment |
|---------|---------|-------------|
| `pnpm start` | Start development server | Development |
| `pnpm ios` | Run on iOS simulator | Development |
| `pnpm android` | Run on Android emulator | Development |
| `pnpm lint` | Check code style | Quality |
| `pnpm type-check` | TypeScript validation | Quality |
| `pnpm test` | Run tests | Quality |
| `pnpm check-all` | Run all quality checks | Quality |

---

## 🚀 Development Commands

### `pnpm start`
Starts the Expo development server.

```bash
pnpm start
```

**What it does:**
- Compiles TypeScript
- Starts the development server
- Displays QR code for Expo Go
- Watches files for changes

**Options:**
```bash
pnpm start --port 8082          # Use custom port
pnpm start --clear              # Clear cache
pnpm start --production          # Production mode
```

**After starting, you can press:**
- `i` - Run on iOS simulator
- `a` - Run on Android emulator
- `w` - Open in web browser
- `j` - Open debugger
- `r` - Restart server
- `q` - Exit

---

### `pnpm ios`
Runs the app on iOS simulator.

```bash
pnpm ios
```

**Prerequisites:**
- Must be running on macOS
- Xcode must be installed
- `pnpm start` should be running in another terminal

**What it does:**
- Starts or uses already running dev server
- Compiles native iOS code
- Launches iOS simulator
- Hot reloads on code changes

**Common Issues:**
```bash
# If simulator doesn't launch
pnpm ios -d                      # Verbose debug mode

# Build from scratch
pnpm ios --clean
```

---

### `pnpm android`
Runs the app on Android emulator or device.

```bash
pnpm android
```

**Prerequisites:**
- Android SDK must be installed
- Emulator running OR device connected via USB
- `pnpm start` should be running in another terminal

**What it does:**
- Starts or uses already running dev server
- Compiles native Android code
- Launches on emulator/device
- Hot reloads on code changes

**Check Connected Devices:**
```bash
adb devices                      # List connected devices
```

---

### `pnpm web`
Runs the app in web browser (for testing, not production).

```bash
pnpm web
```

**What it does:**
- Starts dev server for web
- Opens browser automatically
- Hot reloads changes
- Note: Not all React Native APIs work on web

**Browser:**
- Runs on `http://localhost:19006`

---

## 🔍 Quality & Testing Commands

### `pnpm lint`
Checks code style using ESLint.

```bash
pnpm lint
```

**What it does:**
- Checks JavaScript/TypeScript files
- Reports style violations
- Checks for unused imports
- Checks code complexity

**Auto-fix Issues:**
```bash
pnpm lint --fix                  # Automatically fix fixable issues
pnpm lint src/                   # Lint specific folder
pnpm lint src/file.tsx           # Lint specific file
```

**Common Issues:**
```bash
# Unused variable warning
# Solution: Remove it or prefix with _

// ❌ Error
const unusedVar = 'test'

// ✅ Correct
const _unusedVar = 'test'  // Or just remove it
```

---

### `pnpm type-check`
Validates TypeScript types across the project.

```bash
pnpm type-check
```

**What it does:**
- Checks for TypeScript type errors
- Validates type definitions
- Ensures type safety
- Does NOT compile code

**Common Errors:**
```typescript
// ❌ Type error
const name: string = 123

// ✅ Correct
const name: string = 'John'
const count: number = 123
```

**Fix Type Errors:**
1. Read the error message
2. Check the file and line number
3. Adjust the type or value
4. Run `pnpm type-check` again

---

### `pnpm test`
Runs Jest test suite.

```bash
pnpm test
```

**What it does:**
- Runs all test files (`.test.ts`, `.test.tsx`)
- Shows test results
- Displays code coverage (if configured)
- Exits after running all tests

**Options:**
```bash
pnpm test --watch                # Watch mode, re-run on changes
pnpm test --coverage             # Show code coverage
pnpm test [pattern]              # Run tests matching pattern
pnpm test src/features/          # Test specific folder
```

**Watch Mode (Development):**
```bash
pnpm test:watch
```

Continuously runs tests as you code. Very useful during development.

**Available Watch Mode Commands:**
- `a` - Run all tests
- `f` - Run failed tests only
- `p` - Filter by filename
- `t` - Filter by test name
- `q` - Quit

**Common Issues:**
```bash
# "Cannot find module" error
pnpm install --force
pnpm test

# Cache issues
pnpm test --clearCache
```

---

### `pnpm check-all`
Runs all quality checks in sequence.

```bash
pnpm check-all
```

**What it runs (in order):**
1. `pnpm lint` - ESLint code style check
2. `pnpm type-check` - TypeScript validation
3. `pnpm test` - Jest tests

**When to use:**
- Before committing code
- Before pushing to remote
- In CI/CD pipelines
- To verify code quality

**If any check fails:**
1. Fix lint issues: `pnpm lint --fix`
2. Fix type errors: Check type-check output
3. Fix test failures: Update code or tests

---

## 🏗️ Build Commands

### Preview Environment Build

#### `pnpm start:preview`
Starts the app in preview mode (simulates production).

```bash
pnpm start:preview
```

**When to use:**
- Before releasing to production
- To test production behavior
- To verify environment variables
- To check performance

**Differences from Development:**
- No source maps
- Code optimization
- Minified output
- Production environment variables

#### `pnpm build:preview`
Creates a preview build for distribution.

```bash
pnpm build:preview
```

---

### Production Environment Build

#### `pnpm start:production`
Starts the app in production mode.

```bash
pnpm start:production
```

#### `pnpm build:production:ios`
Creates production iOS build using EAS.

```bash
pnpm build:production:ios
```

**Prerequisites:**
- EAS account configured
- `eas.json` configured
- Certificates and provisioning profiles set up

**What it does:**
- Builds optimized iOS app
- Signs with production certificate
- Outputs .ipa file for App Store

**Time:** Usually takes 5-10 minutes

#### `pnpm build:production:android`
Creates production Android build using EAS.

```bash
pnpm build:production:android
```

**Prerequisites:**
- EAS account configured
- Keystore file configured
- Build profile set up

**What it does:**
- Builds optimized Android app
- Signs with production key
- Outputs .aab file for Google Play

---

## 📦 Package Management

### `pnpm install`
Installs all dependencies.

```bash
pnpm install
```

**When to use:**
- First time setup
- After cloning the repo
- After `package.json` changes

---

### `pnpm add [package]`
Installs and saves a new package.

```bash
pnpm add react-native-calendars    # Regular dependency
pnpm add -D @types/jest            # Dev dependency
```

---

### `pnpm remove [package]`
Removes a package.

```bash
pnpm remove react-native-calendars
```

---

### `pnpm update`
Updates all packages to latest versions.

```bash
pnpm update                         # Update all
pnpm update react-native            # Update specific package
```

---

## 🔧 Other Useful Commands

### TypeScript

#### `pnpm tsc --version`
Check TypeScript version.

```bash
pnpm tsc --version
```

---

### Cache & Cleanup

#### `pnpm store prune`
Removes unused packages from pnpm store.

```bash
pnpm store prune
```

**When to use:**
- Free up disk space
- Fix installation issues
- Regular maintenance

---

## 📊 Command Flow Examples

### Daily Development Workflow

```bash
# 1. Start development server
pnpm start

# 2. In another terminal, run on iOS
pnpm ios

# 3. Develop and test
# (Make code changes)

# 4. Check code quality before committing
pnpm check-all

# 5. If checks fail, fix issues
pnpm lint --fix
```

### Before Pushing Code

```bash
# Run all quality checks
pnpm check-all

# If tests pass, you're good to push!
# If not, fix issues:

# Fix lint issues
pnpm lint --fix

# Fix and run tests
pnpm test:watch

# Check types again
pnpm type-check
```

### Before Production Release

```bash
# 1. Run all checks
pnpm check-all

# 2. Test in preview environment
pnpm start:preview

# 3. Build production versions
pnpm build:production:ios
pnpm build:production:android

# 4. Submit to App Store/Google Play
```

---

## 🐛 Debugging Commands

### View Logs

#### React Native Logs
```bash
pnpm start                          # Already shows logs

# Verbose mode
pnpm start --verbose
```

#### Android Logs
```bash
adb logcat                          # All Android logs
adb logcat *:S ReactNativeJS:V      # React Native only
```

#### iOS Logs
```bash
# In Xcode
Window → Devices and Simulators → Console
```

---

### Inspector/Debugger

#### Open Debugger
```bash
# When dev server is running
# Press 'j' in the terminal
```

Starts React Native Debugger on port 8081.

---

## 📝 Script Reference from package.json

Here's what each script does (if you need to modify them):

```json
{
  "scripts": {
    "start": "expo start",
    "ios": "expo run:ios",
    "android": "expo run:android",
    "web": "expo run:web",
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "type-check": "tsc --noEmit",
    "test": "jest",
    "test:watch": "jest --watch",
    "start:preview": "expo start --mode preview",
    "build:preview": "eas build --platform all --profile preview",
    "start:production": "expo start --mode production",
    "build:production:ios": "eas build --platform ios --profile production",
    "build:production:android": "eas build --platform android --profile production",
    "check-all": "pnpm lint && pnpm type-check && pnpm test"
  }
}
```

---

## ⚡ Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 8081 in use | `pnpm start --port 8082` |
| Module not found | `pnpm install --force` |
| Type errors after update | `pnpm type-check` and fix |
| Tests failing | `pnpm test --clearCache` |
| Build hangs | Stop and restart: `pnpm start --clear` |
| iOS won't build | `cd ios && pod install && cd ..` |
| Android won't build | `./gradlew clean && pnpm android` |

---

## 📚 Environment Variables

Commands are affected by environment variables:

### `.env` Files
```bash
.env                    # Checked in, for shared config
.env.local             # NOT checked in, for local overrides
.env.production         # For production builds
.env.development        # For development builds
```

### Using in Code
```typescript
import { env } from '@/env'

const apiUrl = env.EXPO_PUBLIC_API_URL
```

Variables must start with `EXPO_PUBLIC_` to be accessible in the app.

---

## 🔗 Related Documentation

- [GETTING_STARTED.md](./GETTING_STARTED.md) - Setup instructions
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Folder organization
- [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) - Development patterns

---

## 📞 Need Help?

For issues with specific commands:

1. Check the troubleshooting section above
2. Review the [GETTING_STARTED.md](./GETTING_STARTED.md)
3. Check official Expo docs: https://docs.expo.dev/
4. Check pnpm docs: https://pnpm.io/

**Last Updated:** 2026-06-05
