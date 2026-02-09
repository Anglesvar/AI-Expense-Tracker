import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { ExpenseTrackerScreen } from './ExpenseTrackerScreen';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ExpenseTrackerScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
