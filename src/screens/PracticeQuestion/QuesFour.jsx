import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';

import PracticeHeader from '../../components/PracticeQuestions/PracticeHeader';
import SelectedTabHeader from '../../components/PracticeQuestions/SelectedTabHeader';
import { PencilIcon, CheckIcon } from 'react-native-heroicons/outline';
import { useTheme } from '../../context/ThemeContext';
import { Colors, DarkColors } from '../../theme/colors';
import PracticeBottomButtons from '../../components/PracticeQuestions/PracticeBottomButtons';
import { FONTS } from '../../assets/fonts/DM_Sans';
import { useTranslation } from 'react-i18next';

const QuesFour = ({ navigation }) => {
  const { darkMode } = useTheme();
  const theme = darkMode ? DarkColors : Colors;

  const [answer, setAnswer] = useState('');
  const { t } = useTranslation();

  const styles = useMemo(
    () => createStyles(theme, darkMode),
    [theme, darkMode],
  );

  return (
    <View style={styles.mainContainer}>
      {/* Fixed Header */}
      <PracticeHeader QuesNum={4} completion={50} />

      {/* Scrollable Content */}
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <SelectedTabHeader
          icon={<PencilIcon size={16} color={theme.green} />}
          tab1={t('tab1')}
          tab2={t('tab2')}
        />

        <Text style={styles.questionText}>{t('question')}</Text>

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

        <TextInput
          style={styles.answerInput}
          value={answer}
          onChangeText={setAnswer}
          placeholder={t('type_your_answer_here')}
          placeholderTextColor={theme.n500}
          textAlignVertical="top"
          multiline
          maxLength={2000}
        />

        <Text style={styles.characterCount}>
          {answer.length}/{t('word_limit')}
        </Text>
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
      lineHeight: 31,
      color: theme.n800,
      fontFamily: FONTS.medium,
      marginBottom: 16,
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
      borderColor: theme.green,
      borderRadius: 14,
      backgroundColor: darkMode ? theme.n300 : theme.white,
      padding: 15,
      fontSize: 14,
      color: theme.n800,
      fontFamily: FONTS.regular,
    },

    characterCount: {
      fontSize: 12,
      color: darkMode ? '#9299A5' : '#A0A5AE',
      textAlign: 'right',
      marginTop: 8,
    },
  });
