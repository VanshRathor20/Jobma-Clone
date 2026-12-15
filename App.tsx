/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  BackHandler,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import StackNavigation from './src/navigation/StackNavigation';
import './i18n';
import { ThemeProvider } from './src/context/ThemeContext';
import { useState } from 'react';
import SpeakerContext from './src/context/SpeakerContext';
import React, { useEffect } from 'react';
// import RnSpeedTestProvider, {
//   useRnSpeedTest,
//   RnSpeedTestConfig,
// } from 'rn-speed-test';

// const SomeComponent = () => {
//   const { networkSpeed, networkSpeedText } = useRnSpeedTest();
//   return (
//     <View>
//       <Text>{networkSpeed || 'calculating'}</Text>
//     </View>
//   );
// };

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  // const [error, setError] = useState('');

  // const config: RnSpeedTestConfig = {
  //   token: 'YXNkZmFzZGxmbnNkYWZoYXNkZmhrYWxm',
  //   timeout: 10000,
  //   https: true,
  //   urlCount: 5,
  //   bufferSize: 8,
  //   unit: 'MBps',
  // };

  return (
    // <RnSpeedTestProvider initialConfig={config} onError={setError}>
    <SafeAreaProvider>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkMode ? '#000000' : '#FFFFFF'}
        translucent={false}
      />
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
    // </RnSpeedTestProvider>
  );
}

function AppContent() {
  useEffect(() => {
    const backAction = () => {
      // Return true to stop default back button behavior
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    // Clean up the listener when the component unmounts
    return () => backHandler.remove();
  }, []);
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <NavigationContainer>
      <View style={styles.container}>
        <SpeakerContext>
          <StackNavigation />
        </SpeakerContext>
      </View>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
