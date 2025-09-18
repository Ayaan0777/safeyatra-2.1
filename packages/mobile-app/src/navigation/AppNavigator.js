// packages/mobile-app/src/navigation/AppNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import KycUploadScreen from '../screens/KycUploadScreen';
import VerifyingScreen from '../screens/VerifyingScreen';
import DigitalIdScreen from '../screens/DigitalIdScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false, // Hiding the header for a cleaner, custom look
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="KycUpload" component={KycUploadScreen} />
        <Stack.Screen name="Verifying" component={VerifyingScreen} />
        <Stack.Screen name="DigitalId" component={DigitalIdScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;