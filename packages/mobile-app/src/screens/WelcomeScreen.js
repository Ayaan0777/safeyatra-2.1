// packages/mobile-app/src/screens/WelcomeScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import ScreenContainer from '../components/ScreenContainer';
import PrimaryButton from '../components/PrimaryButton';
import theme from '@safeyatra/shared-theme';

const WelcomeScreen = ({ navigation }) => {
  return (
    <ScreenContainer>
      <View style={styles.content}>
        <MaterialCommunityIcons name="shield-sun" size={120} color={theme.colors.primary} />
        <Text style={styles.title}>Welcome to Safeyatra 2.1</Text>
        <Text style={styles.subtitle}>
          Your personal safety co-pilot for a worry-free journey across India.
        </Text>
      </View>
      <PrimaryButton
        title="Create Your Secure Digital ID"
        onPress={() => navigation.navigate('KycUpload')}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: theme.spacing.xxl,
  },
  title: {
    fontSize: theme.fontSizes.xxl,
    fontWeight: 'bold',
    color: theme.colors.primary,
    textAlign: 'center',
    marginTop: theme.spacing.lg,
  },
  subtitle: {
    fontSize: theme.fontSizes.md,
    color: theme.colors.text_secondary,
    textAlign: 'center',
    marginTop: theme.spacing.md,
    lineHeight: 24,
  },
});

export default WelcomeScreen;