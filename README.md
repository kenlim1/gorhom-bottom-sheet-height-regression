# @gorhom/bottom-sheet — height regression with nested `BottomSheetModalProvider`

Minimal reproduction of a height bug introduced in
[`@gorhom/bottom-sheet@5.2.0`](https://github.com/gorhom/react-native-bottom-sheet/releases/tag/v5.2.0).

## Summary

When a `BottomSheetModal` lives behind a screen that is presented as a native
modal (`presentation: 'modal'` in Expo Router / React Navigation), that
screen must wrap its modal in its own local `BottomSheetModalProvider`,
because the root provider does not reach across the separate native UIWindow
on iOS.

Once the user has visited that modal-presented screen and dismissed it, any
subsequent presentation of an _unrelated_ `BottomSheetModal` on the screen
underneath renders with an **incorrect height**.

## Environment

|                                |                                    |
| ------------------------------ | ---------------------------------- |
| `@gorhom/bottom-sheet`         | `5.2.0` and later (incl. `5.2.14`) |
| Last known good version        | `5.1.8`                            |
| `react-native`                 | `0.81.5`                           |
| `react-native-reanimated`      | `4.1.1`                            |
| `react-native-gesture-handler` | `2.28.0`                           |
| `react-native-screens`         | `4.16.0`                           |
| `expo`                         | `54.0.x`                           |
| `expo-router`                  | `6.0.x`                            |
| Platform                       | iOS (confirmed in iOS Simulator)   |

## Bisect

| Version  | Result             |
| -------- | ------------------ |
| `5.1.8`  | ✅ good            |
| `5.2.0`  | ❌ bad (first bad) |
| `5.2.1`  | ❌ bad             |
| `5.2.3`  | ❌ bad             |
| `5.2.7`  | ❌ bad             |
| `5.2.14` | ❌ bad             |

The regression was introduced somewhere in the diff between
[`v5.1.8...v5.2.0`](https://github.com/gorhom/react-native-bottom-sheet/compare/v5.1.8...v5.2.0).
Looking at the 5.2.0 release notes, the most suspicious commits are the
internal state refactors, in particular:

- `optimise layout state`
- `optimise snap points/detents state`
- `removed isContentHeightFixed shared value`
- `optimise animation state`

## Running the repro

```bash
npm install
npx expo start --clear
```

Then run on iOS Simulator (`i`).

## Steps to reproduce

1. On the home screen, tap **Open InfoBottomSheet**. Observe the bottom sheet
   appears with a particular height (the **expected** height). Dismiss it by
   tapping **Got it** or the **×**.
2. Tap **Go to Date Picker Screen →**. This screen is registered as
   `presentation: 'modal'` in `app/_layout.tsx`, so it appears as a native
   iOS modal sliding up from the bottom.
3. On the modal screen, tap **Open Date Picker Bottom Sheet**. The date
   picker bottom sheet appears. Tap **Cancel** or **Done** to dismiss it.
4. Tap **← Back to Home** to dismiss the modal screen and return to the home
   screen.
5. On the home screen again, tap **Open InfoBottomSheet** a second time.

### Expected behavior

The bottom sheet has the same height as in step 1.

### Actual behavior

The bottom sheet renders with an incorrect (taller) height than step 1.
See screenshots below.

## Screenshots

|                 Step 1 (correct height)                  |                  Step 5 (incorrect height)                   |
| :------------------------------------------------------: | :----------------------------------------------------------: |
| ![correct](./docs/screenshots/step-1-correct-height.png) | ![incorrect](./docs/screenshots/step-5-incorrect-height.png) |

## Why the local `BottomSheetModalProvider` is required

iOS native modals (`presentation: 'modal'`) render in a separate
`UIWindow` / native view hierarchy that the root `BottomSheetModalProvider`
in `app/_layout.tsx` cannot reach. Without the local
`BottomSheetModalProvider` wrapped around the `BottomSheetModal` on the
modal-presented screen, the bottom sheet on that screen does not render at
all.

This is a legitimate, supported pattern — but in `5.2.0`+, this nested
provider corrupts shared library state in a way that affects the _root_
provider's sheets after the modal screen is dismissed.

## Project structure

```
app/
  _layout.tsx          # Root provider + Stack with /date-picker as 'modal'
  index.tsx            # Home screen with InfoBottomSheet
  date-picker.tsx      # Modal-presented screen with nested provider
components/
  InfoBottomSheet.tsx  # Content of the home screen bottom sheet
  DatePickerBottomSheet.tsx
```

The bottom sheets use `enableDynamicSizing` and no `snapPoints`, but the bug
also reproduces with explicit `snapPoints` and `enableDynamicSizing={false}`
(an earlier commit in this repo).
