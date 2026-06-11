# Gym Tracker - React Native Prototype

A modern fitness tracking app built with Expo React Native, TypeScript, and Uniwind styling. This is a polished clickable prototype with typed mock data, ready for Supabase backend integration.

## 🎯 Features

### Dashboard (Home Tab)
- **Current Streak Card**: Shows workout streak with weight and goal stats
- **Workout Calendar**: Heatmap visualization of exercise activity for the month
- **Body Weight Trend**: Interactive chart with "This month" / "This year" filter
- **Calories Remaining**: Daily calorie tracking with Cutting/Maintain/Bulking modes

### Workout Flow
1. **Routine Selection**: Choose from chest, back, legs, full body, or other routines
2. **Exercise Execution**: 
   - Curated exercise illustrations with coaching cues
   - Set logging with weight and reps input
   - Built-in rest timer (tap to count down by 5s)
   - Progress tracking through exercises
3. **Summary Screen**:
   - Total weight lifted and duration
   - Motivational comparison ("You lifted a helicopter today")
   - Share button using native share dialog

### Additional Tabs
- **Nutrition**: Meal log with calorie and protein tracking
- **Social**: Friend group visibility with member stats
- **Profile**: User profile with achievements

## 🚀 Quick Start

### Prerequisites
- Node.js (v20+ recommended)
- npm or yarn
- Expo CLI (installed globally or via npx)
- iOS Simulator (Mac) or Android Emulator

### Installation

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start the Expo development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

### Available Scripts

```bash
npm start          # Start Expo development server
npm run ios        # Run on iOS simulator
npm run android    # Run on Android emulator
npm run web        # Run in web browser
npm run typecheck  # Run TypeScript type checking
npm run lint       # Run ESLint
npm test           # Run Vitest tests
```

## 🏗️ Project Structure

```
gym_tracker/
├── app/                          # Expo Router screens
│   ├── (tabs)/                   # Bottom tab navigation
│   │   ├── index.tsx            # Dashboard/Home screen
│   │   ├── nutrition.tsx        # Nutrition tracking
│   │   ├── social.tsx           # Friends & groups
│   │   ├── profile.tsx          # User profile
│   │   └── _layout.tsx          # Tab navigation config
│   ├── workout/                  # Workout flow screens
│   │   ├── index.tsx            # Routine selection
│   │   ├── [routine].tsx        # Exercise execution
│   │   └── summary.tsx          # Workout summary
│   └── _layout.tsx              # Root navigation
├── src/
│   ├── components/               # Reusable UI components
│   │   ├── AppCard.tsx          # Card container
│   │   ├── CalendarHeatmap.tsx  # Activity calendar
│   │   ├── ExerciseIllustration.tsx
│   │   ├── HelicopterIllustration.tsx
│   │   ├── SegmentedControl.tsx
│   │   └── TrendChart.tsx       # Weight trend chart
│   ├── data/
│   │   └── mockData.ts          # Mock data for prototype
│   ├── domain/
│   │   ├── models.ts            # TypeScript types
│   │   └── repositories.ts      # Repository interfaces
│   ├── lib/
│   │   └── supabase.ts          # Supabase client scaffold
│   ├── repositories/
│   │   └── mockRepositories.ts  # Mock implementations
│   ├── services/
│   │   ├── workoutSummary.ts    # Business logic
│   │   └── workoutSummary.test.ts
│   └── global.css               # Tailwind/Uniwind styles
└── assets/                       # App icons and images
```

## 🎨 Design System

### Colors
- **Ink**: `#111111` - Primary text and dark elements
- **Coal**: `#1c1c1e` - Secondary dark
- **Flame**: `#ff7a30` - Primary brand orange
- **Cream**: `#fffaf4` - Warm highlight backgrounds
- **Mist**: `#f4f5f7` - App background

### Components
All components use Uniwind (Tailwind CSS for React Native) with the custom color palette defined in `src/global.css`.

## 📊 Data Layer

### Domain Models
- `UserProfile`, `FriendGroup`, `GroupMember`
- `MealEntry`, `CalorieGoal`, `NutritionMode`
- `RoutineType`, `Routine`, `Exercise`
- `WorkoutSession`, `WorkoutSet`, `WorkoutSummary`
- `BodyWeightEntry`

### Repository Pattern
The app uses a repository pattern with interfaces defined in `src/domain/repositories.ts`:
- `WorkoutRepository` - Workout sessions and exercises
- `NutritionRepository` - Meals and calorie goals
- `GroupRepository` - Friends and group visibility
- `BodyRepository` - Weight entries and exercise dates

Currently implemented with mock data in `src/repositories/mockRepositories.ts`, ready to be replaced with Supabase implementations.

## 🧪 Testing

The project includes unit tests for workout summary calculations:
- Total lifted weight calculation (weight × reps per set)
- Duration formatting
- Routine completion detection
- Summary object construction

Run tests with:
```bash
npm test
```

## 🔌 Supabase Integration (Scaffolded)

The app includes Supabase client scaffolding:

1. Environment variables configured in `.env.example`:
   ```
   EXPO_PUBLIC_SUPABASE_URL=
   EXPO_PUBLIC_SUPABASE_ANON_KEY=
   ```

2. Typed client wrapper in `src/lib/supabase.ts`

3. Repository interfaces designed for easy Supabase migration

To enable Supabase:
1. Create a Supabase project
2. Copy `.env.example` to `.env`
3. Add your Supabase URL and anon key
4. Implement Supabase-backed repositories following the existing interfaces

## 📱 Navigation

The app uses Expo Router with:
- File-based routing
- Bottom tab navigation with custom center action button
- Stack navigation for workout flow
- Type-safe route parameters

### Center Action Button
The eye-catching orange `+` button in the center of the tab bar opens the workout routine selection screen.

## ✅ Verification Checklist

- [x] TypeScript strict mode enabled and passing
- [x] ESLint configured and passing
- [x] Unit tests for workout summary logic
- [x] Mock repositories implementing all interfaces
- [x] All domain types strongly typed
- [x] Expo Router navigation configured
- [x] Uniwind + Tailwind v4 configured
- [x] Component library complete
- [x] Dashboard with all required cards
- [x] Complete workout flow (selection → execution → summary)
- [x] Share functionality using Expo sharing APIs
- [x] Supabase client scaffolding ready

## 🎯 Next Steps for MVP

1. **Supabase Setup**:
   - Create database schema matching domain models
   - Implement Supabase-backed repositories
   - Add authentication flow
   - Enable real-time subscriptions for group features

2. **Features to Add**:
   - User registration and login
   - Persistent workout history
   - Meal logging UI
   - Real-time friend activity feed
   - Push notifications for reminders
   - Exercise video/image assets

3. **Polish**:
   - Loading states
   - Error handling
   - Offline support
   - App icons and splash screen customization

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

This is a prototype project. For the MVP phase, focus on:
- Maintaining type safety
- Following the repository pattern
- Writing tests for business logic
- Keeping components reusable and styled with Uniwind
