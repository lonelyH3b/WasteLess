# Wasteless

Wasteless is a React Native (Expo) app that helps minimize material waste when
cutting stock lengths into required pieces. Its **Cut Optimizer** packs a list of
required cuts into the fewest stock pieces using a best-fit decreasing
bin-packing algorithm, accounting for blade kerf (waste per cut), and reports
total waste.

## Features

- Home screen with quick access to the Cut Optimizer.
- Cut Optimizer inputs: stock length, blade kerf, and required cuts (length + quantity).
- Packs cuts into the fewest stock pieces while minimizing leftover waste.
- Visual bar representation of each stock layout (cuts + remaining waste).
- Summary metrics: stocks used, total waste, and waste percentage.
- Marks cuts longer than the stock length as unplaced.
- Core optimization logic is unit-tested.

## Tech stack

- Expo SDK `~58` with Expo Router (file-based routing)
- React Native `0.88`, React `19`
- TypeScript (strict mode)
- `expo-sqlite` (configured plugin)
- Jest + `jest-expo` for tests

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

Runs the Jest suite in `__tests__/`, including `cutting.test.ts` which covers
the `optimizeCuts` algorithm.

## Type check

```bash
npx tsc --noEmit
```

## Project structure

```
app/
  _layout.tsx        # Root stack navigator
  index.tsx          # Home screen
  optimizer.tsx      # Cut Optimizer screen
src/
  utils/
    cutting.ts       # optimizeCuts algorithm + types
__tests__/
  cutting.test.ts    # Unit tests for the optimizer
assets/              # App icons and images
```

## Cut optimizer algorithm

`optimizeCuts(stockLength, kerf, cuts)` (in `src/utils/cutting.ts`):

1. Expands each requested cut into individual pieces according to its quantity.
2. Sorts pieces in descending length (best-fit decreasing).
3. For each piece, tries to fit it into an existing stock piece that leaves the
   smallest leftover (best fit), adding `kerf` between cuts. If it fits, it is
   appended to that stock; otherwise a new stock is started.
4. Pieces longer than `stockLength` are collected in `unplaced`.
5. Returns an `OptimizationResult` with `stockLength`, `kerf`, `stocks`
   (each with `cuts`, `used`, `waste`), `unplaced`, and `totalWaste`.

## License

See [LICENSE](./LICENSE) for details.
