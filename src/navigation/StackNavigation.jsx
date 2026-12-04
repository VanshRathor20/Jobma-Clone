import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomePage from '../screens/WelcomePage';
import WelcomePage2 from '../screens/WelcomePage2';
import DeviceSetup from '../screens/DeviceSetup';
import ScreeningQuestionnaire from '../screens/ScreeningQuestionnaire';
import BeforeYouBegin from '../screens/BeforeYouBegin';
import EnterInterviewCode from '../screens/EnterInterviewCode';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="WelcomePage"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="WelcomePage" component={WelcomePage} />

      <Stack.Screen name="WelcomePage2" component={WelcomePage2} />
      <Stack.Screen
        options={{
          // headerShown: true,
          title: 'Device Setup',
        }}
        name="DeviceSetup"
        component={DeviceSetup}
      />

      <Stack.Screen
        name="ScreeningQuestionnaire"
        component={ScreeningQuestionnaire}
      />

      <Stack.Screen name="BeforeYouBegin" component={BeforeYouBegin} />

      <Stack.Screen name="EnterInterviewCode" component={EnterInterviewCode} />
    </Stack.Navigator>
  );
};

export default StackNavigation;
