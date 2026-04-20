# 🎯 Habit Tracker

A beautiful, fully-functional React Native habit tracking application with stunning UI/UX. Build better habits one day at a time!

## ✨ Features

- 📱 **Beautiful UI** - Modern dark theme with gradient backgrounds and smooth animations
- 🎯 **Habit Tracking** - Create, edit, and delete habits easily
- 🔥 **Streak System** - Track current and longest streaks for motivation
- 📊 **Statistics Dashboard** - View detailed analytics and progress
- 🎨 **Color Customization** - Choose from 6 beautiful colors for each habit
- 💾 **Local Storage** - All data is saved locally on your device
- ✅ **Daily Completion** - Mark habits as complete with a single tap
- 📈 **Progress Analytics** - See your completion rates and patterns
- 🌙 **Dark Mode** - Easy on the eyes from morning to night
- 📱 **Responsive Design** - Works seamlessly on all device sizes

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Installation

1. **Clone or navigate to the project**
```bash
cd habit999
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start the app**
```bash
# For iOS
npm run ios

# For Android
npm run android

# For Web
npm run web

# Or start with Expo
npm start
```

## 📱 How to Use

### Adding a Habit
1. Tap the **+** button on the home screen
2. Enter a habit name (required)
3. Add an optional description
4. Choose a color (6 options available)
5. Select frequency (Daily, Weekly, or Monthly)
6. Tap "Create Habit"

### Tracking Progress
1. Tap the **circle icon** on any habit card to mark it as complete for today
2. The circle will fill with the habit's color when completed
3. Your streak and stats will update automatically

### Viewing Statistics
1. Navigate to the **Statistics** tab
2. View your overall stats:
   - Total habits
   - Total completions
   - Best streak
   - Active streaks
   - Monthly completion rate
   - Top 5 habits
   - Weekly overview

### Editing Habits
1. Tap the **pencil icon** on any habit card
2. Or tap the habit card itself to open details
3. Click "Edit" to modify name and description
4. Tap "Save Changes" when done

### Deleting Habits
1. Tap the **trash icon** on any habit card
2. Confirm deletion in the alert

## 🎨 UI/UX Highlights

- **Dark Theme**: Easy on the eyes with a sophisticated color palette
- **Gradient Backgrounds**: Modern aesthetic with linear gradients throughout
- **Smooth Interactions**: Tap feedback and smooth transitions
- **Visual Feedback**: Clear indicators for completed habits
- **Progress Visualization**: Progress bars and streak counters
- **Color Coding**: Each habit can have a unique color for easy identification
- **Intuitive Navigation**: Bottom tab navigation for easy access to all screens

## 📊 Statistics Features

- **Current Streak**: Days of consecutive completions
- **Best Streak**: Your longest streak ever
- **Total Completions**: All-time count
- **Monthly Stats**: Track progress for the current month
- **Weekly View**: See your completion pattern for the week
- **Top Habits**: Your most consistently completed habits

## 💾 Data Management

### Settings Screen Options
- **Reset Progress**: Clear all completion dates while keeping habits
- **Clear All Habits**: Delete all habits permanently
- **View Stats**: Quick access to your statistics

### Local Storage
- All data is stored on your device using AsyncStorage
- No internet connection required
- Data persists between app sessions

## 🔧 Project Structure

```
habit999/
├── App.js                          # Main app entry point
├── package.json                    # Dependencies
├── app.json                        # Expo configuration
├── src/
│   ├── context/
│   │   └── HabitContext.js        # State management with hooks
│   ├── screens/
│   │   ├── HomeScreen.js          # Main habit tracking screen
│   │   ├── StatsScreen.js         # Statistics dashboard
│   │   ├── SettingsScreen.js      # Settings & data management
│   │   └── HabitDetailModal.js    # Habit details & editing
│   └── components/
│       ├── HabitCard.js           # Individual habit display
│       └── AddHabitModal.js       # Habit creation form
└── assets/                         # App icons and images
```

## 🎯 Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Easy development and deployment
- **React Navigation** - Bottom tab navigation
- **Context API** - State management
- **AsyncStorage** - Local data persistence
- **Expo Linear Gradient** - Beautiful gradient backgrounds
- **React Native Feather** - Icon library

## 🎓 How the Streak System Works

1. **Current Streak**: Counts consecutive days with at least one completed habit
2. **Longest Streak**: Your historical best streak
3. **Automatic Calculation**: Streaks are recalculated when you complete or uncomplete a habit
4. **Reset Logic**: Streak resets if you miss a day (unless marked as complete)

## 🛠️ Troubleshooting

### App won't start
- Make sure all dependencies are installed: `npm install`
- Clear cache: `expo start -c`
- Restart your device

### Data not saving
- Check device storage space
- Ensure you have permission to access AsyncStorage
- Try clearing app cache in device settings

### UI looks different
- Make sure you have the latest Expo version
- Update all dependencies: `npm update`
- Check that your device is using a modern OS version

## 📝 Future Enhancements

- 🔔 Push notifications for habit reminders
- 📤 Export habits to CSV
- ☁️ Cloud sync across devices
- 🎯 Goal setting and achievement badges
- 👥 Social sharing features
- 📅 Calendar view of completions
- 🤖 AI-powered habit suggestions
- 🎬 Video tutorials for habit building

## 📄 License

This project is open source and available for personal and educational use.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 💡 Tips for Success

1. **Start Small**: Begin with 2-3 habits to build momentum
2. **Be Consistent**: Track daily for best results
3. **Celebrate Wins**: Review your progress regularly
4. **Adjust Goals**: Modify habits that aren't working for you
5. **Use Colors**: Assign colors to create visual associations

## 📧 Support

For issues, questions, or suggestions, please open an issue on the repository.

---

**Build better habits today! 🚀**

*Made with ❤️ for habit builders*
