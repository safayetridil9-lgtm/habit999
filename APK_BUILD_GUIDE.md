# 📦 APK Build & Installation Guide

## Quick Start

### Option 1: Automated GitHub Actions Build (Easiest)
The project includes a GitHub Actions workflow that automatically builds the APK:

1. **Push to GitHub**: Commit and push your changes to the `main` branch
   ```bash
   git add .
   git commit -m "Build APK"
   git push origin main
   ```

2. **Download APK**: 
   - Go to your GitHub repository
   - Click on "Actions" tab
   - Click the latest "Build APK" workflow
   - Under "Artifacts", download `app-debug` 
   - Extract `app-debug.apk`

3. **Install on Android device** (see Installation section below)

---

### Option 2: Local Build

#### Prerequisites
- **Node.js 16+**: [Download](https://nodejs.org/)
- **Java 17+**: [Download Adoptium](https://adoptium.net/)
- **Git**: [Download](https://git-scm.com/)

#### Build Steps

1. **Clone or open the project**
   ```bash
   cd /workspaces/habit999
   ```

2. **Use automated build script** (Recommended)
   ```bash
   chmod +x build-apk.sh
   ./build-apk.sh
   ```
   
   Or build manually:

3. **Manual build process**
   
   a) Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
   
   b) Prebuild Android:
   ```bash
   npx expo prebuild --platform android --clean
   ```
   
   c) Build APK:
   ```bash
   cd android
   ./gradlew assembleDebug
   ```
   
   d) APK location:
   ```
   android/app/build/outputs/apk/debug/app-debug.apk
   ```

---

## 📲 Installing APK on Android Device

### Step 1: Enable Unknown Sources
1. Open **Settings**
2. Go to **Security** or **Privacy**
3. Enable **"Unknown sources"** or **"Install unknown apps"**

### Step 2: Transfer APK
Choose one method:

**Method A: Drag & Drop (if connected via USB)**
1. Connect Android device to computer via USB
2. Enable "File Transfer" mode on device
3. Open file explorer on computer
4. Drag `app-debug.apk` to device storage

**Method B: Use adb** (if installed)
```bash
adb install app-debug.apk
```

**Method C: Manual Transfer**
1. Copy `app-debug.apk` to USB drive
2. Connect USB drive to USB-C adapter
3. Open Files app on Android
4. Navigate to USB drive
5. Tap the APK file

### Step 3: Install the App
1. Open **Files** app or file manager
2. Navigate to where you placed the APK
3. Tap the **app-debug.apk** file
4. Tap **"Install"** when prompted
5. Once installed, tap **"Open"** or find the app in your apps list

---

## 🔄 Build Troubleshooting

### Issue: "Java version not compatible"
**Solution**: Ensure Java 17+ is installed
```bash
java -version
# Should show version 17 or higher
```

### Issue: "Gradle build failed"
**Solution**: Clear Gradle cache and rebuild
```bash
rm -rf ~/.gradle
cd android
./gradlew clean
./gradlew assembleDebug
```

### Issue: "npm install fails with peer dependency error"
**Solution**: Use legacy peer deps flag (already in build script)
```bash
npm install --legacy-peer-deps
```

### Issue: "Android SDK not found"
**Solution**: Prebuild first
```bash
npx expo prebuild --platform android --clean
```

### Issue: "APK installation fails on device"
**Solution**:
1. Enable developer mode: Settings > About > tap Build Number 7 times
2. Enable USB debugging: Settings > Developer Options > USB Debugging
3. Uninstall any existing version first

---

## 📊 Build Specifications

- **APK Type**: Debug APK (unsigned)
- **Target Android**: API 21+ (Android 5.0+)
- **Min Size**: ~50-80 MB (depends on dependencies)
- **Architecture**: Universal (arm64-v8a, armeabi-v7a)

---

## 🚀 Release Build (For Production)

For a production-ready release build:

```bash
# Generate signing key (one time only)
keytool -genkey -v -keystore my-release-key.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 -alias my-key-alias

# Prebuild
npx expo prebuild --platform android --clean

# Update gradle.properties with key path
# Edit android/gradle.properties:
# MYAPP_RELEASE_STORE_FILE=../my-release-key.keystore
# MYAPP_RELEASE_KEY_ALIAS=my-key-alias
# MYAPP_RELEASE_STORE_PASSWORD=your-password
# MYAPP_RELEASE_KEY_PASSWORD=your-password

# Build release APK
cd android
./gradlew assembleRelease

# APK will be at:
# android/app/build/outputs/apk/release/app-release.apk
```

---

## 🔒 Security Notes

1. **Debug APK**: Suitable for testing only, not recommended for production
2. **Unknown Sources**: Only enable when installing from trusted sources
3. **Backup Data**: The app stores all data locally. Backup before reinstalling OS
4. **Clear App Data**: Use Settings > Apps > Habit Tracker > Storage > Clear Data to reset

---

## 📞 Additional Help

### Useful Commands

Check Java version:
```bash
java -version
```

Check Node version:
```bash
node --version
npm --version
```

Check adb devices (if adb installed):
```bash
adb devices
```

Install APK with adb:
```bash
adb install app-debug.apk
```

Push file to device with adb:
```bash
adb push app-debug.apk /sdcard/Download/
```

### Links
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Building Guide](https://reactnative.dev/docs/android-build-setup)
- [Android Studio](https://developer.android.com/studio)
- [Gradle Documentation](https://gradle.org/)

---

## ✅ Installation Verification

After installing, verify the app works:

1. ✅ App opens without errors
2. ✅ Can create a new habit
3. ✅ Can mark habit as complete
4. ✅ Statistics tab shows data
5. ✅ Settings tab is accessible
6. ✅ Data persists after closing app

---

**Happy Building! 🎉**
