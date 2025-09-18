// packages/mobile-app/src/components/PrimaryButton.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import theme from '@safeyatra/shared-theme';

const PrimaryButton = ({ title, onPress }) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.accent,
    paddingVertical: 14,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: theme.borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    ...theme.shadows.md,
  },
  text: {
    color: theme.colors.text_on_primary,
    fontSize: theme.fontSizes.md,
    fontWeight: 'bold',
  },
});

export default PrimaryButton;