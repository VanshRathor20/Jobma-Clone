import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';

import PracticeHeader from '../../components/PracticeQuestions/PracticeHeader';
import SelectedTabHeader from '../../components/PracticeQuestions/SelectedTabHeader';
import {
  NewspaperIcon,
  CheckIcon,
  LightBulbIcon,
  ArrowUpTrayIcon,
} from 'react-native-heroicons/outline';
import { useTheme } from '../../context/ThemeContext';
import { Colors, DarkColors } from '../../theme/colors';
import PracticeBottomButtons from '../../components/PracticeQuestions/PracticeBottomButtons';
import { FONTS } from '../../assets/fonts/DM_Sans';
import { useTranslation } from 'react-i18next';
import PracticeFileUpload from '../../components/PracticeQuestions/PracticeFileUpload';

const QuesFour = ({ navigation }) => {
  const { darkMode } = useTheme();
  const theme = darkMode ? DarkColors : Colors;

  const { t } = useTranslation();

  const styles = useMemo(
    () => createStyles(theme, darkMode),
    [theme, darkMode],
  );

  return (
    <View style={styles.mainContainer}>
      {/* Fixed Header */}
      <PracticeHeader QuesNum={5} completion={58} />

      {/* Scrollable Content */}
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <SelectedTabHeader
          icon={<NewspaperIcon size={16} color={theme.green} />}
          tab1={t('file_upload')}
          tab2={t('documents_upload')}
        />

        <Text style={styles.questionText}>{t('question')}</Text>

        <View style={styles.tipContainer}>
          <LightBulbIcon size={17} color={theme.yellow} />

          <Text style={styles.tipText}>
            {t('supported_format')} {t('confidential_submission')}
          </Text>
        </View>

        {/* Practice Information */}
        <View style={styles.infoContainer}>
          <View style={styles.checkIconContainer}>
            <CheckIcon size={17} color={theme.white} />
          </View>

          <View style={styles.infoContent}>
            <Text style={styles.infoHeading}>{t('practice_safe_title')}</Text>

            <Text style={styles.infoText}>
              {t('practice_safe_description')}
            </Text>
          </View>
        </View>

        {/* Answer Input */}
        <Text style={styles.answerLabel}>{t('your_answer')}</Text>

        <PracticeFileUpload />
      </ScrollView>

      {/* Fixed Bottom Buttons */}
      <View style={styles.bottomContainer}>
        <PracticeBottomButtons
          title={t('skip_practice')}
          title2={t('next_question')}
          onPress={() => navigation.navigate('QuesFive')}
        />
      </View>
    </View>
  );
};

export default QuesFour;

const createStyles = (theme, darkMode) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: theme.n200,
    },

    container: {
      flex: 1,
      backgroundColor: theme.n200,
    },

    contentContainer: {
      paddingHorizontal: 20,
      paddingTop: 15,
      paddingBottom: 30,
      flexGrow: 1,
    },

    bottomContainer: {
      width: '100%',
      backgroundColor: theme.n200,
    },

    questionText: {
      fontSize: 19,
      lineHeight: 28,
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

    answerLabel: {
      fontSize: 12,
      letterSpacing: 1,
      color: darkMode ? '#9299A5' : '#A0A5AE',
      fontFamily: FONTS.bold,
      marginBottom: 12,
    },

    answerInput: {
      minHeight: 180,
      borderWidth: 1,
      // borderColor: darkMode ? '#454A52' : '#E6E6E6',
      borderColor: theme.n300,
      borderRadius: 14,
      backgroundColor: darkMode ? '#24272D' : '#FFFFFF',
      padding: 15,
      fontSize: 14,
      color: theme.n800,
      fontFamily: FONTS.regular,
      display: 'flex',
      borderStyle: 'dashed',
    },
    uploadIcon: {
      textAlign: 'center',
      alignContent: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      textAlignVertical: 'center',
      textAlignHorizontal: 'center',
    },
    uploadText: {
      fontFamily: FONTS.bold,
      textAlign: 'center',
    },
  });
