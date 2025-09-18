// packages/mobile-app/src/screens/KycUploadScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import ScreenContainer from '../components/ScreenContainer';
import PrimaryButton from '../components/PrimaryButton';
import theme from '@safeyatra/shared-theme';

const KycUploadScreen = ({ navigation }) => {
  // In a real app, you'd use state to manage form inputs
  const handleUpload = () => {
    // This would trigger the expo-image-picker
    alert('Image picker would open here!');
  };

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <Text style={styles.header}>Verify Your Identity</Text>
        <Text style={styles.description}>
          Please upload a government-issued ID. This is encrypted and used only to generate your secure travel pass.
        </Text>

        <TouchableOpacity style={styles.uploadBox} onPress={handleUpload}>
          <Feather name="upload-cloud" size={48} color={theme.colors.secondary} />
          <Text style={styles.uploadText}>Tap to Upload Passport / Aadhaar</Text>
        </TouchableOpacity>
        
        {/* We would add text inputs for itinerary, etc. here */}

      </ScrollView>
      <PrimaryButton
        title="Submit for Verification"
        onPress={() => navigation.navigate('Verifying')}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    fontSize: theme.fontSizes.xl,
    fontWeight: 'bold',
    color: theme.colors.text_primary,
    marginBottom: theme.spacing.sm,
  },
  description: {
    fontSize: theme.fontSizes.md,
    color: theme.colors.text_secondary,
    marginBottom: theme.spacing.xl,
    lineHeight: 22,
  },
  uploadBox: {
    borderWidth: 2,
    borderColor: theme.colors.secondary_light,
    borderStyle: 'dashed',
    borderRadius: theme.borderRadius.lg,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    marginBottom: theme.spacing.xl,
  },
  uploadText: {
    marginTop: theme.spacing.md,
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.md,
  },
});

export default KycUploadScreen;