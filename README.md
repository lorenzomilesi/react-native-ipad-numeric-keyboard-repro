# iPad numeric keyboard reproduction

Standalone React Native 0.88.1 / React 19.3.0 application, generated with
`@react-native-community/cli` 20.2.0. The only runtime dependencies are React
and React Native. There is no keyboard-controller, navigation library,
gesture library, or outside-touch dismissal workaround.

After dismissing the floating numeric keypad with an outside tap, a subsequent
tap anywhere on the screen reopens the full-size keyboard. No button or other
interactive control is required.

## Run on iOS

```sh
npm install
cd ios
pod install
cd ..
npm start -- --port 8082
```

In another terminal:

```sh
npm run ios -- --simulator "iPad (A16)" --port 8082 --no-packager
```

Use the exact simulator name from Xcode if it differs. Alternatively, open
`ios/NumericKeyboardRepro.xcworkspace` in Xcode. Port 8082 keeps this repro
separate from another app's Metro server on 8081.

Debug simulator builds explicitly use `localhost:8082` in
`ios/NumericKeyboardRepro/SceneDelegate.swift`. Rebuild the app after changing
that setting; a JavaScript reload alone cannot update the native bundle URL.
On a physical iPad, configure the development server with your Mac's LAN
address and port 8082.

Open React Native DevTools from Metro (`j`) to read console messages prefixed
with `[NumericKeyboardRepro]`. The unrelated button also displays a focus
snapshot in the app.

## Manual reproduction

1. Use an iPad with Apple's software keyboard. Start with no focused input.
2. Tap the `numeric` input and enter a number.
3. If a floating numeric keypad appears, tap the empty area inside the scroll
   view once to hide it.
4. Tap anywhere on the screen again, for example on empty space or static text.
   There is no need to tap a button or a text input.
5. Observe whether the full-size keyboard opens, and inspect focus and
   keyboard event ordering in the console.
6. Reload and repeat with the `number-pad` input.

When comparing results, record the iPad model, iPadOS version,
whether the floating keypad appeared, whether `onBlur` fired at step 3,
and whether the full keyboard appeared at step 4.

The scroll view uses RN's default `keyboardShouldPersistTaps="never"`.
The unrelated button is optional diagnostic instrumentation: it displays the
focus state but is not required to reproduce the bug. It is outside the scroll
view and does not request focus or dismiss the keyboard. No workaround is enabled.

## Observed result

The reporter confirmed reproduction in this standalone app on an iPad (A16)
simulator running iPadOS 27.2 with Apple's software keyboard.

- Dismissing the floating numeric keypad by tapping outside leaves the input
  focused.
- A subsequent tap anywhere on the screen reopens the full-size keyboard,
  including taps on empty space or static text.
- This reproduction does not depend on `react-native-keyboard-controller`.

## Related upstream report

https://github.com/react/react-native/issues/57411 describes a related switch
to the full keyboard on a second tap on the input. This repro instead tests
a subsequent tap anywhere after the floating keypad has been dismissed,
without requiring a tap on an input or button.

## Validation

```sh
npm run lint
npx tsc --noEmit
npm test -- --runInBand
```

The render smoke test does not verify native keyboard behavior. That requires
the iPad test above.
