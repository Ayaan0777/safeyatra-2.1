// packages/mobile-app/src/screens/DigitalIdScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import ScreenContainer from '../components/ScreenContainer';
import PrimaryButton from '../components/PrimaryButton';
import theme from '@safeyatra/shared-theme';

const DigitalIdScreen = ({ navigation }) => {
  // In a real app, this data comes from the server/blockchain
  const user = {
    name: 'Priya Sharma',
    validFrom: '18 Sep, 2025',
    validUntil: '28 Sep, 2025',
  };

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <View style={styles.successHeader}>
          <Feather name="check-circle" size={40} color={theme.colors.success} />
          <Text style={styles.header}>Verification Successful!</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>SECURE TOURIST PASS</Text>
          <View style={styles.cardBody}>
            <Feather name="user" size={60} color={theme.colors.primary_light} />
            <View style={styles.userDetails}>
              <Text style={styles.label}>NAME</Text>
              <Text style={styles.value}>{user.name}</Text>
              <Text style={styles.label}>VALID UNTIL</Text>
              <Text style={styles.value}>{user.validUntil}</Text>
            </View>
          </View>
          <View style={styles.cardFooter}>
             <Text style={styles.footerText}>Safeyatra 2.1 Digital ID</Text>
          </View>
        </View>
      </View>
      <PrimaryButton
        title="Go to Home Dashboard"
        onPress={() => alert('Home screen would be here!')}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'center' },
  successHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.lg,
  },
  header: {
    fontSize: theme.fontSizes.xl,
    fontWeight: 'bold',
    color: theme.colors.text_primary,
    marginLeft: theme.spacing.sm,
  },
  card: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    ...theme.shadows.md,
  },
  cardTitle: {
    color: theme.colors.secondary_light,
    fontSize: theme.fontSizes.sm,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
  cardBody: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userDetails: {
    marginLeft: theme.spacing.md,
  },
  label: {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.xs,
    textTransform: 'uppercase',
  },
  value: {
    color: theme.colors.text_on_primary,
    fontSize: theme.fontSizes.lg,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  cardFooter: {
    borderTopWidth: 1,
    borderColor: theme.colors.primary_light,
    marginTop: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
  },
  footerText: {
    color: theme.colors.secondary,
    textAlign: 'center',
    fontSize: theme.fontSizes.xs,
  },
});

export default DigitalIdScreen;