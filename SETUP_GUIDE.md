# Habit Tracker - Setup Guide

## 🎉 Welcome to Habit Tracker!

This is a comprehensive guide to get you started with the Habit Tracker application.

## ⚡ Quick Setup (2 minutes)

### 1. Install dependencies
```bash
npm install
```

### 2. Start the development server
```bash
npm start
```

### 3. Choose your platform
- Press `i` for iOS
- Press `a` for Android
- Press `w` for Web

That's it! The app is now running.

## 🎯 App Overview

### Main Screens

#### 🏠 Home Screen
- View all your habits
- Mark habits as complete by tapping the circle icon
- See current streak and completion count
- Quick add button in the top right

#### 📊 Statistics Screen
- View overall habit statistics
- Track completion rates
- See top-performing habits
- Monitor weekly trends

#### ⚙️ Settings Screen
- View app information
- Reset progress or clear all habits
- Feature highlights
- Quick stats summary

## 🎨 Customization Options

### Habit Colors
Choose from 6 beautiful colors:
- 🟣 Purple
- 🔵 Blue
- 🟢 Green
- 🟠 Orange
- 🌸 Pink
- 🟦 Indigo

### Frequency Settings
- Daily (most common)
- Weekly
- Monthly

## 📱 Core Features Explained

### 1. Daily Tracking
- Tap the circle to mark a habit as complete
- Circle fills with color when completed
- Visual feedback shows immediately

### 2. Streak System
- Current Streak: Days done in a row
- Best Streak: Your longest achievement
- Streaks reset if you skip a day (unless you mark it as complete)

### 3. Statistics
- See completion patterns over time
- Track progress by month
- Identify your strongest habits

### 4. Data Persistence
- All data saved to device storage automatically
- No cloud sync needed
- Works offline completely

## 🚀 Getting Started Workflow

### First Time Setup
1. Open the app
2. Tap the **+** button
3. Create your first habit (e.g., "Morning Exercise")
4. Add a description: "20 minutes of exercise"
5. Choose a color you like
6. Tap "Create Habit"

### Daily Routine
1. Check your habits on the Home screen
2. Tap the circle on each completed habit
3. Watch your streaks grow!
4. Sign in to Statistics tab weekly to celebrate progress

### Weekly Review
1. Go to Statistics tab
2. Check your completion rate
3. Review your top habits
4. Adjust habits if needed

## 💡 Pro Tips

### Building Habits Successfully
1. **Start with 2-3 habits**: Don't overwhelm yourself
2. **Track consistently**: Daily tracking is key to success
3. **Celebrate wins**: Review your progress regularly
4. **Adjust as needed**: If a habit isn't working, edit or delete it
5. **Review weekly**: Check the Statistics tab every Sunday

### Best Habits to Track
- Exercise/Fitness
- Reading
- Meditation
- Journaling
- Learning a skill
- Drinking water
- Sleep schedule
- Healthy eating

## 🔧 Advanced Features

### Editing Habits
1. Tap the pencil icon on any habit
2. Or tap the habit card to view details
3. Click "Edit" in the detail view
4. Modify name or description
5. Save changes

### Viewing Habit Details
- Completion count
- All-time best streak
- Current streak
- Monthly completions
- Creation date
- Full description

### Data Management
- **Reset Progress**: Clear completion dates but keep habits
- **Clear All**: Delete everything (use carefully!)

## 📊 Understanding Statistics

### Key Metrics
- **Total Habits**: Number of habits you're tracking
- **Total Completions**: All-time completion count
- **Best Streak**: Your longest streak ever
- **Active Streaks**: Habits with ongoing streaks
- **This Month**: Completions in current month
- **Completion Rate**: Percentage of possible completions

### Weekly View
See which days you're most active and identify patterns.

### Top Habits
Your 5 most consistently completed habits ranked by completion count.

## ❓ FAQ

### Q: Can I export my data?
A: Currently data is stored locally. Future versions will support export.

### Q: Will my data sync across devices?
A: Not currently. Data is stored locally on each device.

### Q: Can I set reminders?
A: Not in this version. Push notifications are coming soon.

### Q: Can I undo a completion?
A: Yes! Tap the habit again to toggle completion off.

### Q: How do streaks work?
A: A streak counts consecutive days when you complete the habit. It resets if you miss a day.

## 🐛 Troubleshooting

### Issue: App crashes on startup
**Solution**: Try these steps:
1. Stop the dev server (Ctrl+C)
2. Clear cache: `npm start -c`
3. Force reinstall: `rm -rf node_modules && npm install`
4. Restart the server

### Issue: Data not saving
**Solution**:
1. Check device storage space
2. Close other apps to free memory
3. Try clearing the app cache in device settings
4. Restart the app

### Issue: UI looks weird
**Solution**:
1. Update dependencies: `npm update`
2. Clear Expo cache: `expo start -c`
3. Force stop and restart the app

## 🎓 Technical Details

### Architecture
- **State Management**: React Context API
- **Data Storage**: AsyncStorage (device local storage)
- **Navigation**: React Navigation (bottom tabs)
- **UI Framework**: React Native + Expo
- **Styling**: StyleSheet API with Gradient backgrounds

### File Structure
```
src/
├── context/HabitContext.js      - All state logic
├── screens/
│   ├── HomeScreen.js            - Main habit view
│   ├── StatsScreen.js           - Analytics
│   ├── SettingsScreen.js        - Configuration
│   └── HabitDetailModal.js      - Detail view
└── components/
    ├── HabitCard.js             - Habit display
    └── AddHabitModal.js         - Habit creation
```

## 📚 Learning Resources

- [React Native Documentation](https://reactnative.dev)
- [Expo Documentation](https://docs.expo.dev)
- [React Navigation Guide](https://reactnavigation.org)
- [Habit Building Science](https://jamesclear.com/atomic-habits)

## 🎯 Next Steps

1. ✅ Install and run the app
2. ✅ Create your first 3 habits
3. ✅ Track for a week
4. ✅ Visit Statistics to review progress
5. ✅ Adjust habits as needed
6. ✅ Build consistency and celebrate wins!

## 🤝 Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review the README.md file
3. Check the code comments for detailed explanations

## 🚀 Ready to Build Better Habits?

Let's go! Your journey to consistent habit building starts today. Start small, stay consistent, and watch yourself transform! 💪

---

**Happy tracking! 🎯**
