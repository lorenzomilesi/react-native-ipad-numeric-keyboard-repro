/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  Button,
  Keyboard,
  KeyboardEventName,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const keyboardEvents: KeyboardEventName[] = [
  'keyboardWillChangeFrame',
  'keyboardDidChangeFrame',
  'keyboardWillShow',
  'keyboardDidShow',
  'keyboardWillHide',
  'keyboardDidHide',
];

function logState(label: string) {
  const state = {
    hasFocusedInput: TextInput.State.currentlyFocusedInput() != null,
    keyboardVisible: Keyboard.isVisible(),
    keyboardMetrics: Keyboard.metrics() ?? null,
  };
  console.log(`[NumericKeyboardRepro] ${label}`, state);
  return state;
}

function App() {
  const numericRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const numberPadRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const [numericValue, setNumericValue] = useState('');
  const [numberPadValue, setNumberPadValue] = useState('');
  const [snapshot, setSnapshot] = useState('No button pressed yet.');

  useEffect(() => {
    const subscriptions = keyboardEvents.map(name =>
      Keyboard.addListener(name, event => {
        console.log(`[NumericKeyboardRepro] ${name}`, event);
        logState(`state at ${name}`);
      }),
    );
    return () => subscriptions.forEach(subscription => subscription.remove());
  }, []);

  const readState = () => {
    const state = {
      ...logState('unrelated button onPress'),
      numericFocused: numericRef.current?.isFocused() ?? false,
      numberPadFocused: numberPadRef.current?.isFocused() ?? false,
    };
    console.log('[NumericKeyboardRepro] snapshot', state);
    setSnapshot(JSON.stringify(state, null, 2));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>iPad numeric keyboard repro</Text>
      <Text>React Native 0.88.1 - no third-party runtime libraries</Text>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="never">
        <Text>1. Tap one input and enter a number.</Text>
        <Text>2. Tap the empty space below to hide the floating keypad.</Text>
        <Text>3. Tap the unrelated button below the scroll view.</Text>
        <Text>keyboardType="numeric"</Text>
        <TextInput
          ref={numericRef}
          accessibilityLabel="Numeric input"
          keyboardType="numeric"
          value={numericValue}
          onChangeText={setNumericValue}
          onFocus={() => logState('numeric onFocus')}
          onBlur={() => logState('numeric onBlur')}
          onEndEditing={() => logState('numeric onEndEditing')}
          style={styles.input}
        />
        <Text>keyboardType="number-pad"</Text>
        <TextInput
          ref={numberPadRef}
          accessibilityLabel="Number-pad input"
          keyboardType="number-pad"
          value={numberPadValue}
          onChangeText={setNumberPadValue}
          onFocus={() => logState('number-pad onFocus')}
          onBlur={() => logState('number-pad onBlur')}
          onEndEditing={() => logState('number-pad onEndEditing')}
          style={styles.input}
        />
        <Text>Empty area: tap here to dismiss the floating keypad.</Text>
        <View style={styles.emptyArea} />
      </ScrollView>
      <Button title="Unrelated button: log focus state" onPress={readState} />
      <Text style={styles.snapshot}>{snapshot}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 64,
    paddingBottom: 32,
    paddingHorizontal: 24,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 8,
  },
  scroll: {
    flex: 1,
    marginVertical: 16,
  },
  content: {
    flexGrow: 1,
    gap: 12,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#555555',
    color: '#000000',
    paddingHorizontal: 12,
    fontSize: 18,
  },
  emptyArea: {
    flex: 1,
    minHeight: 100,
  },
  snapshot: {
    minHeight: 100,
    marginTop: 12,
    color: '#000000',
  },
});

export default App;
