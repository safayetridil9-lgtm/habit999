# Development Guide - Habit Tracker

This guide is for developers who want to extend or modify the Habit Tracker application.

## 🏗️ Architecture Overview

### State Management (Context API)
The `HabitContext` manages all app state:

```javascript
// Key functions:
- addHabit(habit)                           // Add new habit
- updateHabit(id, updates)                 // Update habit properties
- deleteHabit(id)                          // Remove habit
- logHabitCompletion(habitId)             // Record completion
- isCompletedToday(habitId)                // Check if done today
- getHabitStats(habitId)                   // Get stats for habit
- recalculateStreaks(habit)                // Calculate streak logic
```

### Habit Data Model

```javascript
{
  id: string,                    // Unique identifier (timestamp)
  name: string,                  // Habit name
  description: string,           // Optional description
  color: string,                 // 'purple' | 'blue' | 'green' | 'orange' | 'pink' | 'indigo'
  frequency: string,             // 'Daily' | 'Weekly' | 'Monthly'
  createdAt: string,             // ISO date string
  completedDates: string[],      // Array of 'YYYY-MM-DD' strings
  currentStreak: number,         // Days in current streak
  longestStreak: number          // Best streak ever
}
```

## 📁 Folder Structure

```
habit999/
├── App.js                              # Main app with navigation setup
├── package.json                        # Dependencies and scripts
├── app.json                            # Expo configuration
├── .babelrc                            # Babel configuration
├── metro.config.js                     # Metro bundler config
├── README.md                           # User documentation
├── SETUP_GUIDE.md                      # Setup instructions
├── DEVELOPMENT.md                      # This file
├── .gitignore                          # Git ignore rules
└── src/
    ├── context/
    │   └── HabitContext.js             # State management
    ├── screens/
    │   ├── HomeScreen.js               # Main screen (habits list)
    │   ├── StatsScreen.js              # Statistics dashboard
    │   ├── SettingsScreen.js           # Settings page
    │   └── HabitDetailModal.js         # Habit detail & edit modal
    └── components/
        ├── HabitCard.js                # Individual habit card
        └── AddHabitModal.js            # Add habit form
```

## 🔄 Data Flow

```
User Action (tap)
    ↓
Screen Component (HomeScreen, etc.)
    ↓
Event Handler (handleAddHabit, etc.)
    ↓
Context Function (addHabit, updateHabit, etc.)
    ↓
State Update (setHabits)
    ↓
AsyncStorage Save (persistence)
    ↓
UI Re-render
```

## 🎨 Styling System

### Color Palette
```javascript
// Dark theme colors
Primary:         #e94560 (pink/red)
Background:      #0f1419 (very dark)
Surface:         #1e293b (dark slate)
Text Primary:    #fff (white)
Text Secondary:  #a0aec0 (slate)
Border:          #334155 (dark border)
```

### Gradient Colors (habits)
```javascript
const colors = {
  purple: ['#a855f7', '#ec4899'],
  blue: ['#0ea5e9', '#00b4db'],
  green: ['#10b981', '#34d399'],
  orange: ['#f97316', '#fb923c'],
  pink: ['#e91e63', '#f06292'],
  indigo: ['#6366f1', '#818cf8'],
}
```

## 🛠️ Adding New Features

### Adding a New Button to Home Screen

1. **Import required components** in HomeScreen.js
2. **Add state** if needed using useState
3. **Create handler function**
4. **Add TouchableOpacity component**

Example:
```javascript
import { Export } from 'react-native-feather';

// In component
const [exporting, setExporting] = useState(false);

const handleExport = async () => {
  setExporting(true);
  // Export logic here
  setExporting(false);
};

// In JSX
<TouchableOpacity onPress={handleExport} disabled={exporting}>
  <Export stroke="#fff" />
</TouchableOpacity>
```

### Adding a New Stats Card

1. **Update getHabitStats in HabitContext.js**
2. **Create new calculation logic**
3. **Add StatCard in StatsScreen**

Example:
```javascript
// In HabitContext.js
const getHabitStats = (habitId) => {
  // ... existing code ...
  
  // Add new calculation
  const weeklyAverage = thisMonth / 4;
  
  return {
    // ... existing stats ...
    weeklyAverage
  };
};

// In StatsScreen.js
<StatCard
  icon="📈"
  title="Weekly Avg"
  value={stats?.weeklyAverage?.toFixed(1)}
  gradient={['#6366f1', '#818cf8']}
/>
```

### Adding Push Notifications

1. **Install expo-notifications**
   ```bash
   expo install expo-notifications
   ```

2. **Import and initialize**
   ```javascript
   import * as Notifications from 'expo-notifications';
   
   Notifications.setNotificationHandler({
     handleNotification: async () => ({
       shouldShowAlert: true,
       shouldPlaySound: true,
       shouldSetBadge: false,
     }),
   });
   ```

3. **Schedule notification**
   ```javascript
   await Notifications.scheduleNotificationAsync({
     content: {
       title: "Time for your habit!",
       body: habitName,
     },
     trigger: {
       hour: 8,
       minute: 0,
       repeats: true,
     },
   });
   ```

## 🧪 Testing

### Local Testing Checklist

- [ ] Add a habit successfully
- [ ] Mark habit as complete
- [ ] Complete multiple days in a row (test streaks)
- [ ] Miss a day and verify streak resets
- [ ] View statistics
- [ ] Edit habit name
- [ ] Delete a habit
- [ ] Reset all data
- [ ] Restart app and verify data persists
- [ ] Check UI on different screen sizes

### Common Testing Scenarios

**Streak Testing**:
```javascript
// Manually test in HabitContext.js
const testDates = [
  '2024-01-01',
  '2024-01-02',
  '2024-01-03',
  // Skip a day
  '2024-01-05',
];
// Should show streak of 3, then reset
```

## 📊 Performance Tips

1. **Memoization**: Use React.memo for performance-critical components
   ```javascript
   const HabitCard = React.memo(({ habit }) => {
     // Component code
   });
   ```

2. **useCallback**: Memoize event handlers
   ```javascript
   const handleComplete = useCallback(() => {
     // Handler logic
   }, [dependencies]);
   ```

3. **Lazy Loading**: Load data incrementally for large lists
   ```javascript
   <FlatList
     data={habits}
     renderItem={renderHabit}
     maxToRenderPerBatch={10}
   />
   ```

## 🐛 Debugging

### Available Dev Tools

1. **React DevTools**: Inspect component tree
   ```javascript
   // Enable in Expo
   import 'react-native-reanimated'; // Enables Hermes on Expo
   ```

2. **Console Logging**:
   ```javascript
   console.log('Debug:', habit);
   console.group('Habit Details');
   console.log('Name:', habit.name);
   console.log('Streaks:', habit.currentStreak);
   console.groupEnd();
   ```

3. **Network Inspection**: Use reverse.expo.dev for network debugging

## 📈 Scaling the App

### For Large Habit Collections

1. **Pagination**: Load habits in batches
   ```javascript
   const HABITS_PER_PAGE = 20;
   const [page, setPage] = useState(1);
   ```

2. **Search/Filter**: Add search functionality
   ```javascript
   const filtered = habits.filter(h => 
     h.name.toLowerCase().includes(search.toLowerCase())
   );
   ```

3. **Database Migration**: Move to SQLite for better performance
   ```bash
   expo install expo-sqlite
   ```

## 🔐 Security Considerations

1. **Data Sanitization**: Validate user input
   ```javascript
   if (!name.trim() || name.trim().length === 0) {
     throw new Error('Invalid habit name');
   }
   ```

2. **Error Handling**: Wrap async operations
   ```javascript
   try {
     await AsyncStorage.setItem('habits', JSON.stringify(habits));
   } catch (error) {
     console.error('Storage error:', error);
     // Show user-friendly error message
   }
   ```

## 👥 Contributing

### Code Style
- Use arrow functions
- Use const/let, avoid var
- Add comments for complex logic
- Follow React hooks conventions
- Keep components small and focused

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git commit -m "Add new feature"

# Create pull request
```

## 📚 Useful Resources

- [React Native Best Practices](https://reactnative.dev/docs/managing-dependencies)
- [Expo Best Practices](https://docs.expo.dev/guides/adopting-typescript/)
- [React Hooks Documentation](https://react.dev/reference/react/hooks)
- [AsyncStorage Docs](https://react-native-async-storage.github.io/async-storage/)

## 🚀 Deployment

### Building for Production

**iOS**:
```bash
eas build --platform ios
```

**Android**:
```bash
eas build --platform android
```

### Publishing to Stores
- [Apple App Store Guide](https://docs.expo.dev/submit/ios/)
- [Google Play Store Guide](https://docs.expo.dev/submit/android/)

## 🎯 Roadmap Ideas

- [ ] Cloud sync (Firebase)
- [ ] Social sharing
- [ ] Habit templates
- [ ] Advanced analytics (charts, graphs)
- [ ] AI recommendations
- [ ] Widget support
- [ ] Web version with web storage sync
- [ ] Dark/Light theme toggle
- [ ] Custom notifications
- [ ] Backup/restore functionality
- [ ] Habit categories
- [ ] Collaborative habits (social)
- [ ] Gamification (badges, achievements)

---

**Happy coding! 🚀**
