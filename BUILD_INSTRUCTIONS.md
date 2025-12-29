
# How to Generate APK and EXE Files

Follow these steps on your local machine to create the installation files.

## Prerequisites
1. Install [Node.js](https://nodejs.org/)
2. For **APK**: Install [Android Studio](https://developer.android.com/studio)
3. For **EXE**: No extra software needed besides Node.js.

## Generating the Windows EXE
1. Open your terminal in the project folder.
2. Run: `npm install`
3. Run: `npm run build:exe`
4. Your `.exe` file will be in the `dist-desktop` folder.

## Generating the Android APK
1. Open your terminal in the project folder.
2. Run: `npm install`
3. Run: `npm run mobile:android:setup`
4. Run: `npm run mobile:android:build`
5. Android Studio will open. Inside Android Studio:
   - Go to **Build** > **Build Bundle(s) / APK(s)** > **Build APK(s)**.
6. The APK will be generated for your phone.
