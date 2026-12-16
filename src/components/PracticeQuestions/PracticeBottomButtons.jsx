import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { useTheme } from '../../context/ThemeContext';
import { Colors, DarkColors } from '../../theme/colors';
import { FONTS } from '../../assets/fonts/DM_Sans';
import React, { useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function PracticeBottomButtons({ title, title2 }) {
  const navigation = useNavigation();
  const { darkMode } = useTheme();

  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(
    () => createStyles(theme, darkMode),
    [theme, darkMode],
  );
  return (
    <View>
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.skipButton}
          activeOpacity={1}
          onPress={() => navigation.navigate('SkipPractice')}
        >
          <Text style={styles.skipButtonText}>{title}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.nextButton}
          activeOpacity={1}
          onPress={() => navigation.navigate('QuesTwo')}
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
      backgroundColor: theme.n300,
      borderTopWidth: 1,
      borderTopColor: theme.n500,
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

    nextButtonText: {
      fontSize: 14,
      color: '#FFFFFF',
      fontFamily: FONTS.medium,
    },
  });
