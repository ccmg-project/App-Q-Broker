# 🚀 Getting Started Guide

Complete instructions to set up and run the React Native project.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Configuration](#configuration)
4. [Running the Project](#running-the-project)
5. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before starting, ensure you have:

### Required
- **Node.js** 18.x or higher
  - [Download from nodejs.org](https://nodejs.org/)
  - Check: `node --version`

- **pnpm** (Node Package Manager)
  - Install: `npm install -g pnpm`
  - Check: `pnpm --version`

- **Git**
  - [Download from git-scm.com](https://git-scm.com/)

### For iOS Development (macOS only)
- **Xcode** 15.x or higher
  - Install from App Store or [developer.apple.com](https://developer.apple.com/)
  - Install Command Line Tools: `xcode-select --install`

- **CocoaPods**
  - Check: `pod --version`
  - Install: `sudo gem install cocoapods`

### For Android Development
- **Android Studio** with:
  - Android SDK 33 or higher
  - Android Emulator or physical device

---

## Installation

### Step 1: Clone the Repository
```bash
# If you have git access
git clone <repository-url>
cd react-native

# Or if you already have the project
cd d:\LearningProject\react-native
```

### Step 2: Install Dependencies
```bash
# Install all npm packages
pnpm install

# If you encounter issues, clean cache first
pnpm store prune
pnpm install
```

This will install:
- React Native and Expo SDK
- TypeScript
- UI libraries (NativeWind)
- Testing tools (Jest)
- Linting tools (ESLint)
- And all other dependencies

### Step 3: Verify Installation
```bash
# Check Node.js
node --version

# Check pnpm
pnpm --version

# Check project setup
pnpm type-check
```

---

## Configuration

### Step 1: Environment Variables

1. Check `env.ts` file in the root:
```typescript
export const env = {
  // Your app configuration
  EXPO_PUBLIC_API_URL: 'https://api.example.com',
  // ... other variables
}
```

2. If needed, create `.env.local` (for sensitive data):
```bash
# .env.local (not tracked by git)
EXPO_PUBLIC_API_KEY=your_secret_key
EXPO_PUBLIC_API_URL=https://your-api-url.com
```

3. Environment variables must start with `EXPO_PUBLIC_` to be accessible in the app

### Step 2: Verify Configuration Files

Essential files that should already be configured:
- ✅ `app.config.ts` - Expo app configuration
- ✅ `tsconfig.json` - TypeScript settings
- ✅ `babel.config.js` - Babel transpiler
- ✅ `jest.config.js` - Testing configuration

---

## Running the Project

### Option 1: Development Mode (Recommended)

#### Start the Development Server
```bash
pnpm start
```

This will:
1. Start the Expo development server
2. Show a QR code in the terminal
3. Allow you to run on iOS, Android, or Web

#### Run on iOS (macOS only)
```bash
# In another terminal, while dev server is running
pnpm ios
```

Or press `i` in the dev server terminal.

#### Run on Android
```bash
# Make sure Android Emulator is running or device is connected
# In another terminal, while dev server is running
pnpm android
```

Or press `a` in the dev server terminal.

#### Run on Web (for testing)
```bash
pnpm web
```

Press `w` in the dev server terminal.

### Option 2: Using Expo Go (Mobile Testing)

1. Install Expo Go on your phone:
   - iOS: [App Store](https://apps.apple.com/app/apple-store/id982107779)
   - Android: [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Start dev server:
```bash
pnpm start
```

3. Scan the QR code with your phone camera (iPhone) or Expo Go app (Android)

### Option 3: Preview Environment
```bash
# Run preview build (simulates production)
pnpm start:preview
```

---

## Project Scripts Reference

### Development
```bash
pnpm start              # Start dev server
pnpm ios                # Run on iOS simulator
pnpm android            # Run on Android emulator
pnpm web                # Run on web browser
```

### Quality & Testing
```bash
pnpm lint               # Check code style with ESLint
pnpm type-check         # Check TypeScript types
pnpm test               # Run Jest tests
pnpm test:watch         # Run tests in watch mode
pnpm check-all          # Run all checks (lint, type-check, test)
```

### Building
```bash
# Preview environment
pnpm start:preview
pnpm build:preview

# Production environment
pnpm start:production
pnpm build:production:ios
pnpm build:production:android
```

See [COMMANDS.md](./COMMANDS.md) for detailed script descriptions.

---

## First Time Setup Checklist

- [ ] Node.js 18+ installed
- [ ] pnpm installed globally
- [ ] Repository cloned
- [ ] `pnpm install` completed successfully
- [ ] `pnpm type-check` passes
- [ ] Development server starts with `pnpm start`
- [ ] Can run on iOS/Android simulator
- [ ] `pnpm check-all` passes

---

## Troubleshooting

### Installation Issues

#### "pnpm: command not found"
```bash
# Install pnpm globally
npm install -g pnpm

# Verify
pnpm --version
```

#### "node_modules is corrupted"
```bash
# Clean and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

#### "Permission denied" errors (macOS/Linux)
```bash
# Use sudo for global installations (if needed)
sudo pnpm install -g pnpm
```

### Development Server Issues

#### Port 8081 already in use
```bash
# Stop the process using the port
# Or use a different port
pnpm start --port 8082
```

#### "Cannot find module" errors
```bash
# Clear cache and reinstall
pnpm install --force
pnpm type-check
```

### iOS Issues (macOS)

#### CocoaPods issues
```bash
# Clean pods
cd ios
pod deintegrate
pod install
cd ..
```

#### Xcode build fails
```bash
# Clear Xcode cache
rm -rf ~/Library/Developer/Xcode/DerivedData/*
pnpm ios
```

### Android Issues

#### Android Emulator won't start
- Open Android Studio
- Go to Device Manager
- Create/start an emulator
- Then run `pnpm android`

#### Gradle sync fails
```bash
# Clean gradle cache
./gradlew clean
pnpm android
```

#### "Unexpected character" in SDK path
- Check `env.ts` has correct paths
- Android SDK path should not have spaces

### TypeScript Type Errors

#### "Cannot find type definitions"
```bash
# Reinstall dependencies
pnpm install --force

# Type-check again
pnpm type-check
```

#### ESLint errors
```bash
# Fix auto-fixable issues
pnpm lint --fix

# Check remaining issues
pnpm lint
```

---

## Next Steps

After successful setup:

1. **Read the Documentation**
   - [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Understand folder structure
   - [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) - Learn development patterns

2. **Explore the Codebase**
   - Check out `src/features/home/` for an example feature
   - Look at `src/components/ui/` for reusable components
   - Review `src/lib/` for utilities and configurations

3. **Start Development**
   - Create a new feature following the guide
   - Add a new route in `src/app/`
   - Use existing components from `@/components/ui`

4. **Testing**
   - Run `pnpm test` to execute tests
   - Write tests for new features

---

## Common Questions

**Q: Do I need to install iOS/Android SDKs?**
A: Not for development with Expo Go app. For native development, yes - follow the platform-specific guides above.

**Q: Can I develop on Windows?**
A: Yes! You can use Android emulator or physical devices. iOS development requires macOS.

**Q: What's the difference between `pnpm start` and `pnpm start:preview`?**
A: `start` is for development with hot reload. `start:preview` simulates production environment.

**Q: How do I add new npm packages?**
A: Use `pnpm add package-name` or `pnpm add -D package-name` for dev dependencies.

**Q: How do I update npm packages?**
A: Use `pnpm update` or `pnpm update package-name` for specific packages.

---

## Support & Resources

- **Expo Documentation:** https://docs.expo.dev/
- **React Native Docs:** https://reactnative.dev/docs/getting-started
- **TypeScript Docs:** https://www.typescriptlang.org/docs/
- **TailwindCSS Docs:** https://tailwindcss.com/docs
- **NativeWind Docs:** https://www.nativewind.dev/

---

## Getting Help

If you encounter issues:

1. Check this troubleshooting section
2. Review the [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)
3. Check project README.md for additional info
4. Consult official documentation links above

**Last Updated:** 2026-06-05
