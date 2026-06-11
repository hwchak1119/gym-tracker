# Development Guide

## 🛠️ Development Workflow

### Running the App

```bash
# Install dependencies (first time only)
npm install --legacy-peer-deps

# Start development server
npm start

# Then in the Expo DevTools:
# - Press 'i' for iOS simulator
# - Press 'a' for Android emulator
# - Scan QR code with Expo Go app on physical device
```

### Code Quality

```bash
# Run all checks before committing
npm run typecheck  # TypeScript validation
npm run lint       # ESLint checks
npm test          # Run unit tests
```

## 📝 Adding New Features

### Adding a New Screen

1. Create a new file in the appropriate directory:
   - Tab screens: `app/(tabs)/your-screen.tsx`
   - Nested screens: `app/your-feature/screen.tsx`

2. Use the Expo Router conventions:
   ```typescript
   import { View, Text } from 'react-native';
   
   export default function YourScreen() {
     return (
       <View className="flex-1 bg-mist">
         <Text className="text-ink">Your Screen</Text>
       </View>
     );
   }
   ```

3. Navigation is automatic with file-based routing!

### Adding a New Component

1. Create component in `src/components/YourComponent.tsx`:
   ```typescript
   import { View } from 'react-native';
   
   type YourComponentProps = {
     // Define props
   };
   
   export function YourComponent({ }: YourComponentProps) {
     return (
       <View className="rounded-3xl bg-white p-5">
         {/* Component content */}
       </View>
     );
   }
   ```

2. Export and use:
   ```typescript
   import { YourComponent } from '@/components/YourComponent';
   ```

### Styling with Uniwind

Use Tailwind-style classes directly in `className`:

```typescript
<View className="flex-1 bg-mist px-5 py-3">
  <Text className="text-2xl font-black text-ink">Title</Text>
  <View className="mt-4 rounded-[28px] bg-white p-5 shadow-sm">
    {/* Card content */}
  </View>
</View>
```

Custom colors from `src/global.css`:
- `bg-ink`, `text-ink` - Black (#111111)
- `bg-flame`, `text-flame` - Orange (#ff7a30)
- `bg-cream`, `text-cream` - Warm light (#fffaf4)
- `bg-mist`, `text-mist` - App background (#f4f5f7)
- `bg-coal`, `text-coal` - Dark gray (#1c1c1e)

### Adding Business Logic

1. Define types in `src/domain/models.ts`
2. Add repository interface in `src/domain/repositories.ts`
3. Create service in `src/services/your-service.ts`
4. Add tests in `src/services/your-service.test.ts`
5. Mock implementation in `src/repositories/mockRepositories.ts`

Example:
```typescript
// src/services/your-service.ts
import type { YourModel } from '@/domain/models';

export function calculateSomething(data: YourModel): number {
  // Business logic here
  return result;
}

// src/services/your-service.test.ts
import { describe, expect, it } from 'vitest';
import { calculateSomething } from './your-service';

describe('your service', () => {
  it('calculates correctly', () => {
    expect(calculateSomething({ /* data */ })).toBe(expected);
  });
});
```

## 🎨 Design Guidelines

### Component Structure
1. Use `AppCard` for consistent card styling
2. Follow the spacing system: `gap-3`, `gap-5` for main spacing
3. Use `rounded-[28px]` for main cards, `rounded-3xl` for inner elements
4. Apply shadows sparingly: `shadow-sm`, `shadow-lg`

### Typography
- Titles: `text-4xl font-black text-ink`
- Subtitles: `text-2xl font-black text-ink`
- Labels: `text-sm font-bold text-black/45`
- Body: `text-base font-semibold text-black/60`

### Buttons
Primary action:
```typescript
<Pressable className="h-14 flex-row items-center justify-center rounded-[22px] bg-flame">
  <Icon color="#ffffff" size={20} />
  <Text className="ml-2 font-black text-white">Action</Text>
</Pressable>
```

Secondary action:
```typescript
<Pressable className="h-14 items-center justify-center rounded-[22px] bg-ink">
  <Text className="font-black text-white">Secondary</Text>
</Pressable>
```

### Icons
Using `lucide-react-native`:
```typescript
import { Home, Flame, Plus } from 'lucide-react-native';

<Home color="#ff7a30" size={22} />
```

## 🔄 State Management

Currently using React hooks for local state:
```typescript
const [value, setValue] = useState<Type>(initialValue);
```

For global state in MVP, consider:
- Zustand (lightweight)
- React Context (built-in)
- Jotai (atomic state)

## 🗄️ Data Flow

```
UI Component
    ↓
Repository Interface (in domain/)
    ↓
Mock Repository (current) → Supabase Repository (MVP)
    ↓
Service/Business Logic
    ↓
Domain Models
```

### Example Data Flow

```typescript
// In your screen component
import { workoutRepository } from '@/repositories/mockRepositories';

const [routines, setRoutines] = useState<Routine[]>([]);

useEffect(() => {
  workoutRepository.listRoutines().then(setRoutines);
}, []);
```

## 🧪 Testing Strategy

### Unit Tests
Test pure functions in services:
```typescript
describe('feature', () => {
  it('does something correctly', () => {
    const result = yourFunction(input);
    expect(result).toBe(expected);
  });
});
```

### Integration Tests (Future)
- Test repository implementations
- Test API calls
- Test navigation flows

### Manual Testing Checklist
- [ ] Dashboard loads without errors
- [ ] Can select a routine
- [ ] Can log sets with weight and reps
- [ ] Rest timer counts down
- [ ] Can complete routine and see summary
- [ ] Share button opens native share dialog
- [ ] Tab navigation works
- [ ] All cards render correctly on different screen sizes

## 🐛 Debugging

### TypeScript Errors
```bash
npm run typecheck
```

### Linting Errors
```bash
npm run lint
```

### Runtime Errors
- Check Metro bundler console
- Check device/simulator console
- Use React DevTools
- Add `console.log` for debugging (remove before committing!)

### Performance
- Use React DevTools Profiler
- Check for unnecessary re-renders with `React.memo`
- Optimize list rendering with `FlatList` for large lists

## 📦 Dependencies

### Core
- `expo` - React Native framework
- `expo-router` - File-based navigation
- `react-native` - Core framework
- `typescript` - Type safety

### Styling
- `uniwind` - Tailwind for React Native
- `tailwindcss` - CSS framework

### UI
- `lucide-react-native` - Icon library
- `react-native-svg` - SVG support
- `react-native-gesture-handler` - Touch gestures
- `react-native-reanimated` - Animations

### Backend (Scaffolded)
- `@supabase/supabase-js` - Supabase client
- `react-native-url-polyfill` - URL support

### Dev Tools
- `vitest` - Testing framework
- `eslint` - Linting
- `@testing-library/react-native` - Component testing

## 🚀 Deployment Preparation

### Environment Variables
1. Copy `.env.example` to `.env`
2. Fill in Supabase credentials
3. Never commit `.env` to version control

### Build for Production

iOS:
```bash
eas build --platform ios
```

Android:
```bash
eas build --platform android
```

(Requires Expo Application Services account)

## 📚 Resources

- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [Uniwind Docs](https://docs.uniwind.dev/)
- [React Native Docs](https://reactnative.dev/)
- [Supabase Docs](https://supabase.com/docs)
- [Lucide Icons](https://lucide.dev/)

## 💡 Tips

1. **Hot Reload**: Save files to see changes instantly
2. **Clear Cache**: Shake device → "Reload" if things break
3. **Type Safety**: Let TypeScript catch errors at compile time
4. **Component Reuse**: Extract reusable UI into components
5. **Mock First**: Build UI with mock data, wire real data later
6. **Test Business Logic**: Focus tests on calculations and transformations
7. **Git Hygiene**: Commit working code, write descriptive messages
8. **Performance**: Use `useMemo` and `useCallback` for expensive operations

## ⚠️ Common Issues

### Metro bundler won't start
```bash
npx expo start -c  # Clear cache
```

### TypeScript errors after adding dependencies
```bash
npm install --legacy-peer-deps
npx expo start -c
```

### Styling not applying
1. Check `src/global.css` is imported in `app/_layout.tsx`
2. Check Metro config has Uniwind plugin
3. Restart Metro bundler

### Navigation not working
1. Ensure file is in correct directory
2. Check `export default` is used
3. Check Expo Router documentation for naming conventions
