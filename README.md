# Wasteless

A React Native (Expo) app built with Expo Router.

## Prerequisites

- Node.js (tested with v22)
- npm
- For device/simulator runs: Expo Go app, or Xcode (iOS) / Android Studio (Android)

## Install

```bash
npm install
```

## Run

Start the Metro bundler / dev server:

```bash
npm start
```

Then choose a target:

```bash
npm run android   # Android emulator / device
npm run ios       # iOS simulator (macOS only)
npm run web       # Web browser
```

Or run directly:

```bash
npx expo start
npx expo start --web
npx expo start --ios
npx expo start --android
```

Useful flags:

```bash
npx expo start --offline   # no network (Metro cache)
npx expo start --clear     # clear Metro cache
```

## Test

```bash
npm test
```

## Type check

```bash
npx tsc --noEmit
```

