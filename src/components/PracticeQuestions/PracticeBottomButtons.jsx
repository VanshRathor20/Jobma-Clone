import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { Colors, DarkColors } from '../../theme/colors';
import { FONTS } from '../../assets/fonts/DM_Sans';
import React, { useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function PracticeBottomButtons({
  title,
  title2,
  disabled,
  onPress,
}) {
  const { darkMode } = useTheme();
  const theme = darkMode ? DarkColors : Colors;
  const styles = useMemo(
    () => createStyles(theme, darkMode),
    [theme, darkMode],
  );
  const navigation = useNavigation();
  return (
    <View>
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.skipButton}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('SkipPractice')}
        >
          <Text style={styles.skipButtonText}>{title}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.nextButton, disabled && styles.nextButtonDisabled]}
          activeOpacity={0.7}
          disabled={disabled}
          onPress={onPress}
        >
          <Text style={styles.nextButtonText}>{title2}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const createStyles = (theme, darkMode) =>
  StyleSheet.create({
    bottomContainer: {
      flexDirection: 'row',
      paddingHorizontal: 11,
      paddingTop: 11,
      paddingBottom: 12,
      gap: 11,
      backgroundColor: theme.n200,
      borderTopWidth: 1,
      borderTopColor: theme.n300,
    },
    skipButton: {
      flex: 1,
      height: 55,
      borderRadius: 10,
      borderWidth: 1.2,
      borderColor: theme.green,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'transparent',
    },
    skipButtonText: {
      fontSize: 14,
      color: theme.green,
      fontFamily: FONTS.medium,
    },
    nextButton: {
      flex: 1,
      height: 55,
      borderRadius: 10,
      backgroundColor: theme.green,
      alignItems: 'center',
      justifyContent: 'center',
    },
    nextButtonDisabled: {
      opacity: 0.5,
    },
    nextButtonText: {
      fontSize: 14,
      color: '#FFFFFF',
      fontFamily: FONTS.medium,
    },
  });
