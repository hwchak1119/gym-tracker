# App Flow & Navigation

## 🗺️ Navigation Structure

```
Root Stack
├── Tabs Group
│   ├── Home/Dashboard (index.tsx)
│   ├── Nutrition
│   ├── [Center + Button] → Opens Workout Flow
│   ├── Social
│   └── Profile
│
└── Workout Stack
    ├── Routine Selection (index.tsx)
    ├── Exercise Execution ([routine].tsx)
    └── Summary (summary.tsx)
```

## 🏠 Tab Navigation

### Bottom Tab Bar
```
┌─────────────────────────────────────┐
│                                     │
│         MAIN CONTENT AREA           │
│                                     │
│                                     │
└─────────────────────────────────────┘
╭───────────────────────────────────╮
│  🏠    🥗    ⊕    👥    👤       │
│ Home  Food  START  Social Profile │
╰───────────────────────────────────╯
     ↑      ↑     ↑     ↑      ↑
   index nutrition + social profile
                   ↓
         Opens Workout Flow
```

## 📱 Screen Flows

### 1. Dashboard Flow (Home Tab)
```
┌─────────────────────┐
│   Dashboard         │
│                     │
│  [Streak Card]      │
│  [Calendar Card]    │
│  [Weight Card]      │
│  [Calories Card]    │
│                     │
│  Scrollable         │
└─────────────────────┘
```

**Features:**
- View current workout streak
- See weight and goal
- Check workout calendar heatmap
- Track body weight trend (month/year toggle)
- Monitor calories (cutting/maintain/bulking)
- Group member count badge

### 2. Workout Flow
```
Step 1: Routine Selection
┌─────────────────────┐
│  Choose today       │
│                     │
│  [Chest Routine]    │
│  [Back Routine]     │
│  [Legs Routine]     │
│  [Full Body]        │
│  [Others]           │
│                     │
└─────────────────────┘
        ↓ (Tap routine)
        
Step 2: Exercise Execution
┌─────────────────────┐
│  ← Back    1/3      │
│                     │
│  Barbell Bench      │
│  [Illustration]     │
│  "Keep shoulders.." │
│                     │
│  [Current Set: 1]   │
│  Weight: [60] kg    │
│  Reps:   [8]        │
│                     │
│  [Rest Timer: 60s]  │ (appears after set)
│                     │
│  [Done Set] [Next]  │
└─────────────────────┘
        ↓ (Complete routine)
        
Step 3: Summary
┌─────────────────────┐
│  ← Back to Home     │
│                     │
│  You lifted a       │
│  helicopter today   │
│  [🚁 Illustration]  │
│                     │
│  Total: 1,336 kg    │
│  Duration: 45 min   │
│                     │
│  [Saved Reference]  │
│                     │
│  [Share to Friends] │
└─────────────────────┘
```

### 3. Nutrition Flow
```
┌─────────────────────┐
│   Food log          │
│                     │
│  [Protein Today]    │
│   80g protein       │
│                     │
│  [Meal Entry 1]     │
│   Greek yogurt...   │
│   420 cal, 32g      │
│                     │
│  [Meal Entry 2]     │
│   Chicken rice...   │
│   690 cal, 48g      │
│                     │
│  [+ Add meal]       │
└─────────────────────┘
```

### 4. Social Flow
```
┌─────────────────────┐
│   Friends           │
│                     │
│  [Group Card]       │
│   Cutting Club      │
│   Everyone can cheer│
│                     │
│  [Friend: Hurray]   │
│   75.4 kg current   │
│                     │
│  [Friend: Joy]      │
│   56.1 kg current   │
│                     │
│  [Friend: Alex]     │
│   82.5 kg current   │
└─────────────────────┘
```

### 5. Profile Flow
```
┌─────────────────────┐
│   Hurray        ⚙   │
│                     │
│  [Avatar Card]      │
│     H               │
│   75.4 kg           │
│   Goal: 72 kg       │
│                     │
│  [Achievement]      │
│  First shared       │
│  workout 🏆         │
└─────────────────────┘
```

## 🎬 User Journey Examples

### Starting a Workout
```
1. User opens app → Sees Dashboard
2. Taps orange + button in center
3. Sees routine selection
4. Taps "Chest Routine"
5. Sees first exercise: Barbell Bench Press
6. Enters weight: 80kg, reps: 8
7. Taps "Done set"
8. Rest timer starts (60s)
9. Tap timer to count down faster
10. Enters second set: 80kg, 6 reps
11. Taps "Done set", rest timer
12. Taps "Done exercise"
13. Sees second exercise
14. Completes all exercises
15. Taps "Summary"
16. Sees total weight and duration
17. Taps "Share result to friends"
18. Native share dialog opens
19. Shares to WhatsApp/messaging app
20. Returns to Dashboard
```

### Checking Progress
```
1. User opens app → Dashboard
2. Sees current streak: "5 workout days"
3. Checks calendar heatmap
4. Orange squares show workout days
5. Scrolls down to weight card
6. Taps segmented control: "This year"
7. Chart updates to show 4 months of data
8. Sees downward trend: 79kg → 75kg
9. Checks calories card
10. Switches mode: "Cutting" → "Maintain"
11. Target updates: 1850 → 2350 cal
```

### Viewing Social Activity
```
1. Tap Social tab (👥 icon)
2. See group name: "Cutting Club"
3. See all 3 members
4. Each member shows current weight
5. Icons indicate recent activity (🏋️ or 🥗)
```

## 🔄 Navigation Patterns

### Back Navigation
- **Hardware back button** (Android): Returns to previous screen
- **< Back button**: Returns to previous screen
- **← Arrow in header**: Returns to previous screen

### Tab Switching
- Tap any tab icon to switch
- Current tab highlighted in orange (`#ff7a30`)
- Inactive tabs in gray (`#a5a5a8`)

### Deep Linking (Ready for MVP)
- `gymtracker://workout/chest` → Open chest routine
- `gymtracker://profile` → Open profile
- `gymtracker://workout/summary` → Open summary

## 🎨 Visual Hierarchy

### Screen Structure Pattern
```
┌──────────────────────────────┐
│  [Status Bar - Light]        │  ← System status bar
├──────────────────────────────┤
│  [Header Area]               │  ← Title, badges, back button
│   Title + Subtitle           │     Padding: pt-16
│   Date / Context             │
├──────────────────────────────┤
│                              │
│  [Main Content]              │  ← Scrollable content
│   Gap-5 between cards        │     Padding: px-5
│                              │
│  [Card 1]                    │  ← AppCard components
│  [Card 2]                    │     Rounded-[28px]
│  [Card 3]                    │     Shadow-sm
│                              │
├──────────────────────────────┤
│  [Tab Bar - Floating]        │  ← Bottom tab bar
│   Home Food + Social Profile │     Rounded-[30px]
└──────────────────────────────┘     Bottom: 18, Sides: 24
```

## 🎯 Interaction Patterns

### Button Press States
- **Default**: Full opacity, defined colors
- **Pressed**: `active:opacity-80` (slightly transparent)
- **Disabled**: Not implemented in prototype

### Input Focus
- **TextInput**: Border highlight on focus
- **Keyboard**: Numeric for weight/reps inputs

### Loading States
- Not implemented in prototype (instant mock data)
- In MVP: Show skeleton screens or spinners

### Error States
- Not implemented in prototype
- In MVP: Show error messages and retry options

## 📊 Data Update Patterns

### Local State Updates
```
User Action → State Change → UI Re-render
```

Example: Logging a set
```
1. User enters weight: 80
2. React state updates
3. Input displays: "80"
4. User taps "Done set"
5. Set added to session array
6. Set counter increments
7. Rest timer activates
8. UI updates immediately
```

### Future: Real-time Updates (MVP)
```
User Action → Supabase → Real-time Subscription → UI Update
```

Example: Friend completes workout
```
1. Friend finishes workout
2. Supabase database updates
3. Real-time listener triggers
4. Friend list updates with activity icon
5. Notification shows (optional)
```

## 🎨 Animation Opportunities (MVP)

Current prototype: Standard React Native animations

Future enhancements:
- **Tab transitions**: Smooth fade between tabs
- **Card entry**: Stagger animation on scroll
- **Rest timer**: Circular progress indicator
- **Celebration**: Confetti on routine completion
- **Weight chart**: Animate line drawing
- **Calendar**: Pulse on active days

## 🔐 Authentication Flow (MVP)

Not in prototype, planned for MVP:
```
First Launch
    ↓
Onboarding Screens
    ↓
Sign Up / Login
    ↓
Dashboard (with real user data)
```

## 📱 Platform Differences

### iOS
- Native share sheet with all apps
- Swipe-based navigation gestures
- Status bar integration
- Haptic feedback support (can add)

### Android
- Material design share intent
- Hardware back button support
- System navigation gestures
- Notification support

### Web
- Limited native features
- Mouse/keyboard interactions
- Responsive breakpoints needed
- Desktop-optimized layout

---

_This flow represents the V1 prototype with mock data. All navigation and interactions are functional and ready for backend integration._
