import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import PracticeHeader from '../../components/PracticeQuestions/PracticeHeader';
import SelectedTabHeader from '../../components/PracticeQuestions/SelectedTabHeader';

import {
  AdjustmentsHorizontalIcon,
  LightBulbIcon,
  CheckIcon,
} from 'react-native-heroicons/outline';

import { Colors, DarkColors } from '../../theme/colors';
import { useTheme } from '../../context/ThemeContext';
import { useTranslation } from 'react-i18next';
import { FONTS } from '../../assets/fonts/DM_Sans';
import PracticeBottomButtons from '../../components/PracticeQuestions/PracticeBottomButtons';

const QuesThree = ({ navigation }) => {
  const { t } = useTranslation();
  const { darkMode } = useTheme();
  const theme = darkMode ? DarkColors : Colors;

  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const answers = [
    t('option_daily_tasks'),
    t('option_project_management'),
    t('option_both'),
    t('option_regular_meetings'),
  ];

  const styles = useMemo(
    () => createStyles(theme, darkMode),
    [theme, darkMode],
  );

  return (
    <View style={{ flex: 1 }}>
      <PracticeHeader QuesNum={3} completion={38} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <SelectedTabHeader
          icon={<AdjustmentsHorizontalIcon size={17} color={theme.green} />}
          tab1={t('single_select')}
          tab2={t('multiple_choice')}
        />
        <Text style={styles.questionText}>{t('organization_question')}</Text>

        {/* Tip Information */}
        <View style={styles.tipContainer}>
          <LightBulbIcon size={17} color={theme.yellow} />

          <Text style={styles.tipText}>{t('answer_instruction')}</Text>
        </View>

        {/* Practice Information */}
        <View style={styles.infoContainer}>
          <View style={styles.checkIconContainer}>
            <CheckIcon size={17} color={theme.white} />
          </View>

          <View style={styles.infoContent}>
            <Text style={styles.infoHeading}>{t('practice_safe_title')} </Text>

            <Text style={styles.infoText}>
              {t('practice_safe_description')}
            </Text>
          </View>
        </View>

        {/* Answer Options */}
        <Text style={styles.answerLabel}>{t('your_answer')}</Text>

        <View style={styles.answersContainer}>
          {answers.map((answer, index) => {
            const isSelected = selectedAnswer === index;

            return (
              <TouchableOpacity
                key={index}
                activeOpacity={0.8}
                onPress={() => setSelectedAnswer(index)}
                style={[
                  styles.answerOption,
                  isSelected && styles.selectedAnswerOption,
                ]}
              >
                <View
                  style={[
                    styles.radioOuter,
                    isSelected && styles.selectedRadioOuter,
                  ]}
                >
                  {isSelected && <View style={styles.radioInner} />}
                </View>

                <Text
                  style={[
                    styles.answerText,
                    isSelected && styles.selectedAnswerText,
                  ]}
                >
                  {answer}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
      <PracticeBottomButtons
        title={t('skip_practice')}
        title2={t('next_question')}
        onPress={() => navigation.navigate('QuesFour')}
      />
    </View>
  );
};

export default QuesThree;

const createStyles = (theme, darkMode) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.n200,
    },

    contentContainer: {
      paddingHorizontal: 20,
      paddingTop: 15,
      paddingBottom: 25,
    },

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

    // Answer Section
    answerLabel: {
      fontSize: 12,
      letterSpacing: 1,
      color: darkMode ? '#9299A5' : '#A0A5AE',
      fontFamily: FONTS.bold,
      marginBottom: 12,
    },

    answersContainer: {
      gap: 9,
    },

    answerOption: {
      minHeight: 55,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: darkMode ? theme.n400 : '#E6E6E6',
      backgroundColor: darkMode ? theme.n300 : theme.white,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 18,
      paddingVertical: 12,
      gap: 13,
    },

    selectedAnswerOption: {
      backgroundColor: darkMode ? '#174E37' : '#D0EBDD',
      borderColor: '#55AD80',
      borderWidth: 1.5,
    },

    radioOuter: {
      width: 20,
      height: 20,
      borderRadius: 10,
      borderWidth: 2,
      borderColor: darkMode ? '#626873' : '#DADADA',
      alignItems: 'center',
      justifyContent: 'center',
    },

    selectedRadioOuter: {
      backgroundColor: '#4EAD7C',
      borderColor: '#4EAD7C',
    },

    radioInner: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: darkMode ? 'black' : '#FFFFFF',
    },

    answerText: {
      flex: 1,
      fontSize: 14,
      color: theme.n800,
      fontFamily: FONTS.regular,
    },

    selectedAnswerText: {
      color: darkMode ? '#E0F5E8' : '#253B32',
      fontFamily: FONTS.medium,
    },
  });
