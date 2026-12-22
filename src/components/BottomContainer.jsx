import React, { useMemo } from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Colors, DarkColors } from '../theme/colors';
import AppText from './AppText';
import { FONTS } from '../assets/fonts/DM_Sans';
// import { FONTS } from '../assets/fonts/DM_Sans';
const BottomContainer = ({ onPress, title, disabled }) => {
  const { darkMode, toggleTheme } = useTheme();

  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(() => createStyles(theme), [darkMode]);
  return (
    <View style={styles.bottomContainer}>
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={[styles.button, disabled && styles.disabledButton]}
      >
        <AppText style={styles.buttonText}>{title}</AppText>
      </Pressable>
    </View>
  );
};

const createStyles = theme =>
  StyleSheet.create({
    bottomContainer: {
      position: 'absolute', // Fixes the container relative to the screen
      bottom: 0, // Pins it to the very bottom
      left: 0, // Stretches from left edge
      right: 0, // Stretches to right edge
      paddingHorizontal: 16,
      paddingTop: 15,
      paddingBottom: 25, // Gives breathing room above the bottom bezel/home bar
      backgroundColor: theme.n100, // Solid background so scrollable content doesn't bleed through
      zIndex: 10, // Ensures it stays above other elements
    },
    button: {
      backgroundColor: theme.green,
      borderRadius: 12,
      elevation: 5,
      paddingVertical: 16,
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      bottom: 25,
      bottom: 0,
    },
    disabledButton: {
      backgroundColor: '#A8EDBA',
      elevation: 0,
    },
    buttonText: {
      fontSize: 15,
      fontFamily: FONTS.regular,
      color: 'white',
      textAlign: 'center',
      // fontFamily: FONTS.regular,
    },
    bottomContainer: {
      paddingHorizontal: 10,
      paddingTop: 15,
      // backgroundColor: '#FFFFFF',
      // backgroundColor: theme.n100,
      minHeight: 100,
      // marginTop: 500,
      bottom: 0,
    },
  });

export default BottomContainer;
