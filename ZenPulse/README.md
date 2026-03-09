# ZenPulse

This is a React Native Expo (SDK 51) application scaffolded for the ZenPulse project.

## Features
- Uses **NativeWind** for styling
- Global context in `context/AppContext.js` handling `isSubscribed` state
- Navigation via `@react-navigation/native` with stack navigator
- Three screens: `Paywall`, `Meditations`, and a modal `MoodModal`

## Getting Started

1. Install dependencies:
```bash
cd ZenPulse
npm install
```

2. Install required Expo & navigation dependencies (if not fetched automatically):
```bash
npx expo install react-native-screens react-native-safe-area-context
npm install @react-navigation/native @react-navigation/native-stack nativewind
```

3. Start the development server:
```bash
npm start
```