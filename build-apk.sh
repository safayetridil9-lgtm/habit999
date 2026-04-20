#!/bin/bash

set -e

echo "🏗️  Starting Habit Tracker APK Build..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is required but not installed."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "❌ Java 17 or higher is required but not installed."
    echo "   Download from: https://adoptium.net/"
    exit 1
fi

JAVA_VERSION=$(java -version 2>&1 | grep -oP '(?<=version ").*?(?=")' | cut -d '.' -f 1)
if [ "$JAVA_VERSION" -lt 17 ]; then
    echo "❌ Java version 17+ is required, but found version $JAVA_VERSION"
    exit 1
fi

echo "✅ Dependencies found:"
echo "   Node.js: $(node --version)"
echo "   Java: $(java -version 2>&1 | head -1)"
echo ""

# Step 1: Install npm dependencies
echo "📦 Installing npm dependencies..."
npm install --legacy-peer-deps
echo "✅ npm dependencies installed"
echo ""

# Step 2: Prebuild Android
echo "🔨 Prebuilding Android project..."
npx expo prebuild --platform android --clean
echo "✅ Android project prebuild complete"
echo ""

# Step 3: Build APK
echo "📱 Building APK..."
cd android
chmod +x gradlew
./gradlew assembleDebug
echo "✅ APK build complete"
echo ""

# Step 4: Copy APK to root
APK_SOURCE="app/build/outputs/apk/debug/app-debug.apk"
APK_DEST="../habit-tracker-debug.apk"

if [ -f "$APK_SOURCE" ]; then
    cp "$APK_SOURCE" "$APK_DEST"
    APK_SIZE=$(du -h "$APK_DEST" | cut -f1)
    echo "✅ APK ready: $APK_DEST"
    echo "   Size: $APK_SIZE"
    echo ""
    echo "📲 Installation Instructions:"
    echo "   1. Copy habit-tracker-debug.apk to your Android device"
    echo "   2. Open Files app and tap the APK"
    echo "   3. If prompted, enable 'Unknown sources' in Settings > Security"
    echo "   4. Tap 'Install' to install the app"
else
    echo "❌ APK not found at expected location: $APK_SOURCE"
    exit 1
fi
