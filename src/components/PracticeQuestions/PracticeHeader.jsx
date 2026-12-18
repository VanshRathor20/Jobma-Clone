import { View, Text, StyleSheet, StatusBar } from 'react-native';

import { FONTS } from '../../assets/fonts/DM_Sans';
import { useTheme } from '../../context/ThemeContext';
import { Colors, DarkColors } from '../../theme/colors';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
const PracticeHeader = ({ QuesNum, completion }) => {
  const { t } = useTranslation();
  const { darkMode } = useTheme();

  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(
    () => createStyles(theme, darkMode),
    [theme, darkMode],
  );

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={darkMode ? 'light-content' : 'dark-content'}
        backgroundColor={darkMode ? '#0E1729' : '#FFFFFF'}
      />

      <View style={styles.header}>
        <View style={styles.practiceBadge}>
          <View style={styles.dot} />
          <Text style={styles.practiceText}>{t('Practice')}</Text>
        </View>

        <Text style={styles.questionText}>Q. {QuesNum}/8</Text>

        {/* Progress Bar */}
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${completion}%` }]} />
        </View>

        {/* Timer */}
        <View style={styles.timerBadge}>
          <Text style={styles.timerText}>01:00</Text>
        </View>
      </View>

      <View style={styles.horizontalLine} />
    </View>
  );
};

const createStyles = (theme, darkMode) => {
  const colors = {
    background: darkMode ? '#1E2B40' : '#FFFFFF',
    border: darkMode ? '#344155' : '#E5E7EB',
    questionText: darkMode ? '#E2E8F0' : '#374151',
    progressTrack: darkMode ? '#344155' : '#E5E7EB',
    timerBackground: darkMode ? '#344155' : '#F3F4F6',
    timerText: darkMode ? '#E2E8F0' : '#374151',
  };

  return StyleSheet.create({
    container: {
      backgroundColor: darkMode ? '#0E1729' : '#FFFFFF',
    },

    header: {
      height: 66,
      width: '100%',
      paddingHorizontal: 11,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 11,
      backgroundColor: colors.background,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      borderBottomWidth: 0.8,
      borderBottomColor: colors.border,
      marginTop: 30,
    },

    practiceBadge: {
      height: 30,
      paddingHorizontal: 13,
      minWidth: 96,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      backgroundColor: '#FFF1C7',
      borderWidth: 1,
      borderColor: '#E8BB57',
      borderRadius: 22,
    },

    dot: {
      width: 7,
      height: 7,
      borderRadius: 50,
      backgroundColor: '#A96C26',
    },

    practiceText: {
      color: '#855A20',
      fontSize: 13,
      fontWeight: '600',
      fontFamily: FONTS.regular,
    },

    questionText: {
      color: colors.questionText,
      fontSize: 14,
      fontWeight: '600',
      fontFamily: FONTS.medium,
    },

    progressTrack: {
      flex: 1,
      height: 4,
      backgroundColor: colors.progressTrack,
      borderRadius: 10,
      overflow: 'hidden',
    },

    progressFill: {
      height: '100%',
      backgroundColor: theme.green,
      borderRadius: 10,
    },

    timerBadge: {
      width: 70,
      height: 30,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.timerBackground,
      borderRadius: 8,
    },

    timerText: {
      color: colors.timerText,
      fontSize: 16,
      fontWeight: '500',
      fontFamily: FONTS.regular,
    },

    horizontalLine: {
      borderWidth: 0.7,
      borderColor: colors.border,
    },
  });
};

export default PracticeHeader;
