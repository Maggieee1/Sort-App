import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Index from './Index';
import PerformanceTest from './PerformanceTest';

const Stack = createNativeStackNavigator();

export default function Home() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Index">
        <Stack.Screen name="Index" component={Index} />
        <Stack.Screen name="PerformanceTest" component={PerformanceTest} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
