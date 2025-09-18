// packages/mobile-app/src/screens/VerifyingScreen.js
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import theme from '@safeyatra/shared-theme';

const VerifyingScreen = ({ navigation }) => {
  useEffect(() => {
    // Simulate a network request for 3 seconds
    const timer = setTimeout(() => {
      navigation.replace('DigitalId'); // Use 'replace' so user can't go back to this screen
    }, 3000);

    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, [navigation]);

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.title}>Verifying Your Details...</Text>
        <Text style={styles.subtitle}>
          Your secure Digital ID is being generated on the blockchain. This may take a moment.
        </Text>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: theme.fontSizes.lg,
    fontWeight: 'bold',
    color: theme.colors.text_primary,
    marginTop: theme.spacing.xl,
  },
  subtitle: {
    fontSize: theme.fontSizes.md,
    color: theme.colors.text_secondary,
    textAlign: 'center',
    marginTop: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
  },
});

export default VerifyingScreen;