FROM eclipse-temurin:17-jdk

# Install Android SDK and build tools
RUN apt-get update && apt-get install -y \
    git \
    curl \
    wget \
    unzip \
    gradle \
    && rm -rf /var/lib/apt/lists/*

# Install Node.js
RUN curl -fsSL https://deb.nodesource.com/setup_18.x | bash - && \
    apt-get install -y nodejs

# Set up Android SDK
RUN mkdir -p /opt/android-sdk/cmdline-tools && \
    cd /opt/android-sdk/cmdline-tools && \
    wget https://dl.google.com/android/repository/commandlinetools-linux-9477386_latest.zip && \
    unzip -q commandlinetools-linux-9477386_latest.zip && \
    mv cmdline-tools latest && \
    rm commandlinetools-linux-9477386_latest.zip

ENV ANDROID_SDK_ROOT=/opt/android-sdk
ENV PATH=$PATH:$ANDROID_SDK_ROOT/cmdline-tools/latest/bin:$ANDROID_SDK_ROOT/platform-tools

# Accept licenses and install SDK components
RUN yes | sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0"

WORKDIR /app

# Copy project
COPY . /app

# Install npm dependencies and prebuild
RUN npm install --legacy-peer-deps && npx expo prebuild --platform android --clean

# Build APK
RUN cd /app/android && chmod +x gradlew && ANDROID_SDK_ROOT=/opt/android-sdk ./gradlew assembleDebug

# Output APK
RUN cp /app/android/app/build/outputs/apk/debug/app-debug.apk /app/app.apk

CMD ["bash"]
