import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomePage from '../screens/WelcomePage';
import WelcomePage2 from '../screens/WelcomePage2';
import DeviceSetup from '../screens/DeviceSetup';
import ScreeningQuestionnaire from '../screens/ScreeningQuestionnaire';
import BeforeYouBegin from '../screens/BeforeYouBegin';
import EnterInterviewCode from '../screens/EnterInterviewCode';
import QuesOne from '../screens/PracticeQuestion/QuesOne';
import SkipPractice from '../screens/SkipPractice';
import QuesTwo from '../screens/PracticeQuestion/QuesTwo';
import QuesThree from '../screens/PracticeQuestion/QuesThree';
import QuesFour from '../screens/PracticeQuestion/QuesFour';
import QuesFive from '../screens/PracticeQuestion/QuesFive';
import QuesSix from '../screens/PracticeQuestion/QuesSix';
import QuesSeven from '../screens/PracticeQuestion/QuesSeven';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      // initialRouteName="WelcomePage"
      initialRouteName="QuesSix"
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
      <Stack.Screen name="QuesOne" component={QuesOne} />
      <Stack.Screen name="SkipPractice" component={SkipPractice} />
      <Stack.Screen name="QuesTwo" component={QuesTwo} />
      <Stack.Screen name="QuesThree" component={QuesThree} />
      <Stack.Screen name="QuesFour" component={QuesFour} />
      <Stack.Screen name="QuesFive" component={QuesFive} />
      <Stack.Screen name="QuesSix" component={QuesSix} />
      <Stack.Screen name="QuesSeven" component={QuesSeven} />
    </Stack.Navigator>
  );
};

export default StackNavigation;
