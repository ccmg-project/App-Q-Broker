# 💻 Development Guide

This guide covers development patterns, best practices, and conventions for this React Native project.

## Table of Contents
1. [Project Architecture](#project-architecture)
2. [Creating Features](#creating-features)
3. [Component Development](#component-development)
4. [State Management](#state-management)
5. [Data Fetching](#data-fetching)
6. [Forms](#forms)
7. [Styling](#styling)
8. [Routing](#routing)
9. [i18n (Internationalization)](#i18n--internationalization)
10. [Testing](#testing)
11. [Code Quality](#code-quality)

---

## Project Architecture

### Architecture Overview

```
┌─────────────────────────────────────────┐
│         src/app (Routes)                 │
├─────────────────────────────────────────┤
│    src/features (Feature Modules)        │
├─────────────────────────────────────────┤
│  src/components/ui (Reusable Components) │
├─────────────────────────────────────────┤
│    src/lib (Utilities & Config)          │
└─────────────────────────────────────────┘
```

### Key Principles

1. **Feature-Based Organization** - Code organized by features, not by type
2. **Separation of Concerns** - Each layer has a specific responsibility
3. **DRY (Don't Repeat Yourself)** - Shared code goes to `components/ui` or `lib`
4. **Type Safety** - Full TypeScript coverage
5. **Absolute Imports** - Use `@/` alias, never relative imports

---

## Creating Features

### Feature Structure

```
src/features/[feature-name]/
├── [feature-name]-screen.tsx     # Main screen component
├── components/                   # Feature-specific components
│   ├── component-one.tsx
│   └── component-two.tsx
├── hooks/                        # Feature custom hooks
│   ├── use-feature-data.ts
│   └── use-feature-state.ts
├── services/                     # API calls & data operations
│   └── api.ts
├── store/                        # State management (Zustand)
│   └── use-feature-store.ts
└── types.ts                      # TypeScript types (optional)
```

### Step-by-Step: Create a New Feature

#### 1. Create the Folder Structure
```bash
mkdir -p src/features/my-feature/{components,hooks,services,store}
```

#### 2. Create the Main Screen
```typescript
// src/features/my-feature/my-feature-screen.tsx
import { View } from 'react-native'
import { Text } from '@/components/ui'
import { MyFeatureComponent } from './components/my-feature-component'

export function MyFeatureScreen() {
  return (
    <View className="flex-1 bg-white">
      <Text className="text-2xl font-bold p-4">My Feature</Text>
      <MyFeatureComponent />
    </View>
  )
}
```

#### 3. Create a Component
```typescript
// src/features/my-feature/components/my-feature-component.tsx
import { View } from 'react-native'
import { Text } from '@/components/ui'

interface MyFeatureComponentProps {
  title?: string
}

export function MyFeatureComponent({
  title = 'Default Title'
}: MyFeatureComponentProps) {
  return (
    <View className="p-4">
      <Text className="text-lg">{title}</Text>
    </View>
  )
}
```

#### 4. Create a Custom Hook
```typescript
// src/features/my-feature/hooks/use-my-feature-data.ts
import { useState, useEffect } from 'react'

export function useMyFeatureData() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    // Fetch data
    setLoading(false)
  }, [])

  return { data, loading, error }
}
```

#### 5. Create API Service
```typescript
// src/features/my-feature/services/api.ts
import { api } from '@/lib/api'

export const myFeatureAPI = {
  getItems: () => api.get('/items'),
  createItem: (data: any) => api.post('/items', data),
  updateItem: (id: string, data: any) => api.put(`/items/${id}`, data),
  deleteItem: (id: string) => api.delete(`/items/${id}`),
}
```

#### 6. Create State Store (if needed)
```typescript
// src/features/my-feature/store/use-my-feature-store.ts
import { create } from 'zustand'

interface MyFeatureState {
  count: number
  increment: () => void
  decrement: () => void
}

export const useMyFeatureStore = create<MyFeatureState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}))
```

#### 7. Create a Route
```typescript
// src/app/(app)/my-feature.tsx
export { MyFeatureScreen as default } from '@/features/my-feature'
```

---

## Component Development

### Writing UI Components

#### Basic Component Structure
```typescript
import { View, ViewProps } from 'react-native'
import { Text } from '@/components/ui'

interface CustomComponentProps extends ViewProps {
  title: string
  description?: string
  onPress?: () => void
}

export function CustomComponent({
  title,
  description,
  onPress,
  className,
  ...rest
}: CustomComponentProps) {
  return (
    <View
      className={`p-4 rounded-lg bg-gray-100 ${className}`}
      {...rest}
    >
      <Text className="text-lg font-bold">{title}</Text>
      {description && (
        <Text className="text-sm text-gray-600 mt-1">
          {description}
        </Text>
      )}
    </View>
  )
}
```

### Best Practices

✅ **Do's:**
- Use TypeScript interfaces for props
- Export types from components
- Use NativeWind classes for styling
- Make components flexible with props
- Write clear prop names
- Document complex props with JSDoc

```typescript
/**
 * A reusable button component
 * @param title - The button text
 * @param variant - Button style variant
 * @param disabled - Whether button is disabled
 */
export function Button({ title, variant, disabled }: ButtonProps) {
  // ...
}
```

❌ **Don'ts:**
- Don't use inline styles
- Don't hardcode values
- Don't make components too specific
- Don't skip TypeScript types
- Don't forget accessibility

### Component Organization

**Small Components** (src/components/ui/):
- Used in multiple features
- Basic UI elements (Button, Input, Modal)
- No business logic

**Feature Components** (src/features/[name]/components/):
- Used only in one feature
- Specific to that feature
- Can have business logic

---

## State Management

### Using Zustand for Global State

#### Define a Store
```typescript
// src/features/auth/store/use-auth-store.ts
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { storage } from '@/lib/storage'

interface User {
  id: string
  name: string
  email: string
}

interface AuthState {
  user: User | null
  isLoggedIn: boolean
  login: (user: User) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      login: (user) => set({ user, isLoggedIn: true }),
      logout: () => set({ user: null, isLoggedIn: false }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => storage),
    }
  )
)
```

#### Use the Store
```typescript
import { useAuthStore } from '@/features/auth/store'

export function LoginScreen() {
  const { login, isLoggedIn } = useAuthStore()

  const handleLogin = async () => {
    const user = { id: '1', name: 'John', email: 'john@example.com' }
    login(user)
  }

  return (
    <View>
      <Button
        title={isLoggedIn ? 'Already Logged In' : 'Log In'}
        onPress={handleLogin}
        disabled={isLoggedIn}
      />
    </View>
  )
}
```

### When to Use Zustand

✅ **Use Zustand for:**
- User authentication state
- App-wide theme/language settings
- Global UI state (modals, navigation)
- Shared data across features

❌ **Don't use for:**
- Server data (use React Query instead)
- Form state (use TanStack Form)
- Component local state (use useState)

---

## Data Fetching

### Using React Query

#### Query Configuration
```typescript
// src/features/items/services/api.ts
import { useQuery, useMutation } from '@tanstack/react-query'
import { api } from '@/lib/api'

const ITEMS_QUERY_KEY = ['items']

export function useGetItems() {
  return useQuery({
    queryKey: ITEMS_QUERY_KEY,
    queryFn: async () => {
      const response = await api.get('/items')
      return response.data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useCreateItem() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: any) => api.post('/items', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ITEMS_QUERY_KEY })
    },
  })
}
```

#### Use in Component
```typescript
import { useGetItems } from '@/features/items/services/api'
import { FlatList, View } from 'react-native'
import { Text, LoadingIndicator } from '@/components/ui'

export function ItemsListScreen() {
  const { data: items, isLoading, error } = useGetItems()

  if (isLoading) return <LoadingIndicator />
  if (error) return <Text>Error loading items</Text>

  return (
    <FlatList
      data={items}
      renderItem={({ item }) => <Text>{item.name}</Text>}
      keyExtractor={(item) => item.id}
    />
  )
}
```

### Query Key Conventions

```typescript
// Single resource
['items']

// With ID
['items', 'detail', id]

// With filters
['items', { page: 1, search: 'query' }]

// Nested resources
['users', userId, 'posts']
```

---

## Forms

### Using TanStack Form + Zod

#### Define Validation Schema
```typescript
// src/features/user/schemas/profile-schema.ts
import { z } from 'zod'

export const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  phone: z.string().regex(/^\d{10}$/, 'Phone must be 10 digits').optional(),
})

export type ProfileFormData = z.infer<typeof profileSchema>
```

#### Create Form Component
```typescript
// src/features/user/components/profile-form.tsx
import { useForm } from '@tanstack/react-form'
import { zodValidator } from '@tanstack/zod-form-adapter'
import { View } from 'react-native'
import { Button, Input, Text } from '@/components/ui'
import { profileSchema, ProfileFormData } from '../schemas/profile-schema'

interface ProfileFormProps {
  onSubmit: (data: ProfileFormData) => Promise<void>
  initialValues?: ProfileFormData
}

export function ProfileForm({ onSubmit, initialValues }: ProfileFormProps) {
  const form = useForm({
    defaultValues: initialValues || {
      name: '',
      email: '',
      phone: '',
    },
    onSubmit: async ({ value }) => {
      await onSubmit(value as ProfileFormData)
    },
    validatorAdapter: zodValidator(),
    validators: {
      onChange: profileSchema,
    },
  })

  return (
    <View className="p-4">
      <form.Field
        name="name"
        children={(field) => (
          <View className="mb-4">
            <Input
              placeholder="Name"
              value={field.state.value}
              onChangeText={(value) => field.handleChange(value)}
              className="p-2 border border-gray-300 rounded"
            />
            {field.state.meta.errors && (
              <Text className="text-red-600 text-sm mt-1">
                {field.state.meta.errors[0]}
              </Text>
            )}
          </View>
        )}
      />

      <form.Field
        name="email"
        children={(field) => (
          <View className="mb-4">
            <Input
              placeholder="Email"
              value={field.state.value}
              onChangeText={(value) => field.handleChange(value)}
              className="p-2 border border-gray-300 rounded"
            />
            {field.state.meta.errors && (
              <Text className="text-red-600 text-sm mt-1">
                {field.state.meta.errors[0]}
              </Text>
            )}
          </View>
        )}
      />

      <Button
        title="Save"
        onPress={() => form.handleSubmit()}
        disabled={form.formState.isSubmitting}
      />
    </View>
  )
}
```

---

## Styling

### NativeWind/TailwindCSS Utilities

#### Common Patterns
```typescript
import { View, Text } from 'react-native'

// Flexbox
<View className="flex flex-row items-center justify-between">
  <Text>Flex Item</Text>
</View>

// Spacing (padding/margin)
<View className="p-4 m-2 mt-8">
  <Text>Spaced Content</Text>
</View>

// Colors
<View className="bg-blue-500">
  <Text className="text-white">Colored Text</Text>
</View>

// Sizing
<View className="w-full h-64 flex-1">
  <Text>Sized Container</Text>
</View>

// Borders & Shadows
<View className="border border-gray-300 rounded-lg shadow-md">
  <Text>Bordered Box</Text>
</View>

// Typography
<Text className="text-lg font-bold text-gray-900">
  Bold Heading
</Text>
<Text className="text-sm text-gray-600">Small text</Text>
```

### Custom Colors

Edit `src/global.css` to add custom colors:
```css
@layer components {
  :root {
    --color-primary: #3b82f6;
    --color-secondary: #10b981;
  }
}
```

Then use in components:
```typescript
<View className="bg-blue-500 text-blue-600">
  Content
</View>
```

---

## Routing

### Expo Router File-Based Routing

#### Basic Routes
```
src/app/
├── _layout.tsx              # Root layout
├── (app)/                   # App group
│   ├── _layout.tsx
│   ├── index.tsx            # / (home)
│   ├── profile.tsx          # /profile
│   └── settings.tsx         # /settings
└── [...messing].tsx         # Catch-all for 404
```

#### Dynamic Routes
```
src/app/
├── users/
│   ├── [id].tsx             # /users/123
│   └── [id]/
│       └── posts.tsx        # /users/123/posts
```

```typescript
// src/app/users/[id].tsx
import { useLocalSearchParams } from 'expo-router'
import { Text, View } from 'react-native'

export default function UserDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()

  return (
    <View>
      <Text>User ID: {id}</Text>
    </View>
  )
}
```

#### Navigation
```typescript
import { useRouter } from 'expo-router'
import { Button } from '@/components/ui'

export function NavigationExample() {
  const router = useRouter()

  return (
    <Button
      title="Go to Profile"
      onPress={() => router.push('/profile')}
    />
  )
}
```

---

## i18n (Internationalization)

### Setup

The project is pre-configured with i18next. Language files are in `src/translations/`.

#### Supported Languages
- English (`en.json`)
- Vietnamese (`vi.json`)

### Adding Translations

#### 1. Add Translation Keys
```json
// src/translations/en.json
{
  "home": {
    "title": "Welcome",
    "description": "Welcome to our app"
  },
  "profile": {
    "name": "Profile",
    "editButton": "Edit Profile"
  }
}
```

```json
// src/translations/vi.json
{
  "home": {
    "title": "Chào mừng",
    "description": "Chào mừng đến ứng dụng của chúng tôi"
  },
  "profile": {
    "name": "Hồ sơ",
    "editButton": "Chỉnh sửa hồ sơ"
  }
}
```

#### 2. Use in Components
```typescript
import { useTranslation } from 'react-i18next'
import { Text, View } from 'react-native'

export function HomeScreen() {
  const { t, i18n } = useTranslation()

  return (
    <View>
      <Text className="text-2xl font-bold">
        {t('home.title')}
      </Text>
      <Text>{t('home.description')}</Text>

      <Button
        title={i18n.language === 'en' ? 'Vietnamese' : 'English'}
        onPress={() =>
          i18n.changeLanguage(
            i18n.language === 'en' ? 'vi' : 'en'
          )
        }
      />
    </View>
  )
}
```

#### 3. Add New Language
1. Create `src/translations/[lang].json`
2. Update `src/lib/i18n/resources.ts`:
```typescript
import enTranslations from '@/translations/en.json'
import viTranslations from '@/translations/vi.json'
import [langTranslations] from '@/translations/[lang].json'

export const resources = {
  en: { translation: enTranslations },
  vi: { translation: viTranslations },
  [lang]: { translation: [langTranslations] },
}
```

---

## Testing

### Writing Tests with Jest

#### Test a Component
```typescript
// src/components/ui/__tests__/button.test.tsx
import { render, screen } from '@/lib/test-utils'
import { Button } from '../button'

describe('Button Component', () => {
  it('renders with correct text', () => {
    render(<Button title="Click me" onPress={jest.fn()} />)
    expect(screen.getByText('Click me')).toBeTruthy()
  })

  it('calls onPress when pressed', () => {
    const onPress = jest.fn()
    const { getByTestId } = render(
      <Button title="Click" onPress={onPress} testID="btn" />
    )
    fireEvent.press(getByTestId('btn'))
    expect(onPress).toHaveBeenCalled()
  })
})
```

#### Test a Hook
```typescript
// src/features/auth/__tests__/use-auth-store.test.ts
import { renderHook, act } from '@testing-library/react-native'
import { useAuthStore } from '../store/use-auth-store'

describe('useAuthStore', () => {
  beforeEach(() => {
    useAuthStore.setState({ user: null, isLoggedIn: false })
  })

  it('logs in a user', () => {
    const { result } = renderHook(() => useAuthStore())
    const user = { id: '1', name: 'John', email: 'john@example.com' }

    act(() => {
      result.current.login(user)
    })

    expect(result.current.isLoggedIn).toBe(true)
    expect(result.current.user).toEqual(user)
  })
})
```

### Running Tests
```bash
pnpm test              # Run all tests
pnpm test:watch        # Watch mode
pnpm test [pattern]    # Run specific tests
```

---

## Code Quality

### ESLint & TypeScript

#### Run Checks
```bash
# TypeScript type checking
pnpm type-check

# ESLint linting
pnpm lint

# Fix auto-fixable issues
pnpm lint --fix

# Run all checks
pnpm check-all
```

### Best Practices

#### Naming Conventions
```typescript
// ✅ Components (PascalCase)
function UserProfile() {}
const UserCard = () => {}

// ✅ Hooks (camelCase, starts with 'use')
function useUserData() {}
function useLocalStorage(key: string) {}

// ✅ Functions (camelCase)
const fetchUserData = () => {}
const handleButtonClick = () => {}

// ✅ Constants (UPPER_CASE)
const MAX_ITEMS = 10
const API_URL = 'https://...'

// ✅ Files (kebab-case for components)
// user-profile.tsx
// use-user-data.ts
// api.ts
```

#### Type Safety
```typescript
// ❌ Avoid 'any'
const data: any = {}

// ✅ Use proper types
interface User {
  id: string
  name: string
  email: string
}
const data: User = { id: '1', name: 'John', email: 'john@example.com' }
```

---

## Common Development Tasks

### Task: Add a New Screen
1. Create file in `src/app/(app)/[screen].tsx`
2. Create feature folder in `src/features/[feature]/`
3. Add components in `[feature]/components/`
4. Add any API calls in `[feature]/services/`
5. Navigate to it using `router.push()`

### Task: Add a New API Endpoint
1. Create hook in `src/features/[feature]/services/api.ts`
2. Use `useQuery` for GET requests
3. Use `useMutation` for POST/PUT/DELETE
4. Manage state with Zustand if needed
5. Handle loading/error states in component

### Task: Add Form to a Feature
1. Create schema in `src/features/[feature]/schemas/`
2. Create form component in `src/features/[feature]/components/`
3. Use TanStack Form + Zod
4. Add validation and error handling
5. Call API on submit

### Task: Add Translations
1. Add keys to `src/translations/en.json`
2. Add keys to `src/translations/vi.json`
3. Use `useTranslation()` hook
4. Call `t('key.path')` to get translations

---

## Summary of Key Points

✅ **Always:**
- Use absolute imports (`@/`)
- Write TypeScript types
- Keep features modular
- Use NativeWind for styling
- Put reusable code in `lib/` or `components/ui/`
- Use Zustand for global state
- Use React Query for server data

❌ **Never:**
- Use relative imports
- Skip TypeScript types
- Put everything in one file
- Use inline styles
- Modify ios/android folders directly
- Use `any` type

---

## Resources

- [Expo Router Documentation](https://expo.github.io/router)
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [React Query Documentation](https://tanstack.com/query/latest)
- [TanStack Form Documentation](https://tanstack.com/form/latest)

**Last Updated:** 2026-06-05
