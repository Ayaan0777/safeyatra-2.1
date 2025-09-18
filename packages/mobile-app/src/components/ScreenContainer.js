// packages/mobile-app/src/components/ScreenContainer.js
import React from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import theme from '@safeyatra/shared-theme';

const ScreenContainer = ({ children }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      <View style={styles.container}>{children}</View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  container: {
    flex: 1,
    padding: theme.spacing.lg,
  },
});

export default ScreenContainer;