import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useMemo } from 'react';
import { ChevronLeftIcon } from 'react-native-heroicons/outline';

import { useTheme } from '../context/ThemeContext';
import { Colors, DarkColors } from '../theme/colors';
import { FONTS } from '../assets/fonts/DM_Sans';
const Header = ({ heading, navigation }) => {
  const { darkMode } = useTheme();

  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(() => createStyles(theme), [darkMode]);
  return (
    <View>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <ChevronLeftIcon size={20} color={theme.n800} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>{heading}</Text>
      </View>
      <View style={styles.horizontalLine}></View>
    </View>
  );
};

export default Header;

const createStyles = theme =>
  StyleSheet.create({
    header: {
      height: 80,
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 18,
      paddingTop: 12,
      gap: 17,
      backgroundColor: theme.n300,
    },

    backArrow: {
      fontSize: 40,
      color: theme.n800,
      marginRight: 14,
    },
    // ChevronLeftIcon: {
    //   color: theme.n800,
    // },

    headerTitle: {
      fontSize: 17,
      color: theme.n800,
      fontFamily: FONTS.bold,
    },
    horizontalLine: {
      borderWidth: 0.7,
      borderColor: theme.n500,
    },
  });
