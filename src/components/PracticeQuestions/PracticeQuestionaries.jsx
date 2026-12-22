import { View, Text, StyleSheet } from 'react-native';
import React, { useMemo } from 'react';
import { Colors, DarkColors } from '../../theme/colors';
import { useTheme } from '../../context/ThemeContext';
import { useTranslation } from 'react-i18next';
import { FONTS } from '../../assets/fonts/DM_Sans';

const PracticeQuestionaries = ({
  ques,
  practiceSafeTitle,
  practiceSafeDesc,
  bulbIcon,
  checkIcon,
  lightingText,
}) => {
  const { t } = useTranslation();

  const { darkMode } = useTheme();

  //   const { startTimer, setTime, remainingTime, clearTime } = useTimer();

  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(
    () => createStyles(theme, darkMode),
    [theme, darkMode],
  );
  return (
    <>
      <Text style={styles.questionText}>{ques}</Text>

      {/* Speaking / Tip Information */}
      <View style={styles.tipContainer}>
        {bulbIcon}
        <Text style={styles.tipText}>{lightingText}</Text>
      </View>

      {/* Practice Information */}
      <View style={styles.infoContainer}>
        <View style={styles.checkIconContainer}>{checkIcon}</View>

        <View style={styles.infoContent}>
          <Text style={styles.infoHeading}>{practiceSafeTitle}</Text>
          <Text style={styles.infoText}>{practiceSafeDesc}</Text>
        </View>
      </View>
    </>
  );
};

export default PracticeQuestionaries;

const createStyles = (theme, darkMode) =>
  StyleSheet.create({
    questionText: {
      fontSize: 19,
      lineHeight: 31,
      color: theme.n800,
      fontFamily: FONTS.medium,
      marginBottom: 16,
    },
    tipContainer: {
      backgroundColor: darkMode ? '#494018' : '#FFF7BF',
      borderColor: '#F0D84B',
      borderWidth: 1,
      borderRadius: 13,
      paddingHorizontal: 16,
      paddingVertical: 12,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 13,
      marginBottom: 9,
    },

    tipText: {
      flex: 1,
      fontSize: 13,
      lineHeight: 19,
      color: darkMode ? '#EAD58B' : '#97732B',
      fontFamily: FONTS.regular,
    },

    // Practice info
    infoContainer: {
      backgroundColor: darkMode ? '#174E37' : '#DDF9E8',
      borderColor: darkMode ? '#25865B' : '#9DE8B8',
      borderWidth: 1,
      borderRadius: 16,
      paddingHorizontal: 15,
      paddingVertical: 12,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      marginBottom: 24,
    },

    checkIconContainer: {
      width: 25,
      height: 25,
      borderRadius: 20,
      backgroundColor: '#2DBB73',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 10,
    },

    infoContent: {
      flex: 1,
    },

    infoHeading: {
      fontSize: 14,
      color: darkMode ? '#C0EBD0' : '#286343',
      fontFamily: FONTS.bold,
      marginBottom: 2,
    },

    infoText: {
      fontSize: 13,
      lineHeight: 17,
      color: darkMode ? '#B8D9C6' : '#396A50',
      fontFamily: FONTS.regular,
    },
  });
