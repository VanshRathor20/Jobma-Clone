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
import { CheckIcon, XMarkIcon } from 'react-native-heroicons/outline';
import { useTheme } from '../../context/ThemeContext';
import { Colors, DarkColors } from '../../theme/colors';
import PracticeBottomButtons from '../../components/PracticeQuestions/PracticeBottomButtons';
import { FONTS } from '../../assets/fonts/DM_Sans';
import { useTranslation } from 'react-i18next';

const QuesSix = ({ navigation }) => {
  const { t } = useTranslation();

  const { darkMode } = useTheme();
  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(() => createStyle(theme, darkMode), [theme, darkMode]);

  const [select, setSelected] = useState(null);

  const toggleOption = option => {
    setSelected(prev => (prev === option ? null : option));
  };

  return (
    <View style={styles.mainContainer}>
      <PracticeHeader QuesNum={6} completion={70} />

      <ScrollView
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <SelectedTabHeader
          icon={
            <View style={{ display: 'flex', flexDirection: 'row' }}>
              <CheckIcon size={13} color={theme.green} />
              <XMarkIcon size={13} color={theme.green} />
            </View>
          }
          tab1={t('question_type')}
          tab2={t('title')}
        />

        {/* question */}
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

        <Text style={styles.answerLabel}>{t('your_answer')}</Text>

        {/* true or false choice */}
        <View style={{ display: 'flex', flexDirection: 'row', gap: 20 }}>
          <TouchableOpacity
            onPress={() => toggleOption('true')}
            activeOpacity={0.7}
            style={{
              backgroundColor: theme.n300,
              height: 200,
              borderRadius: 14,
              width: 180,
              borderWidth: 2,
              borderColor: select === 'true' ? theme.green : theme.n300,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <View
              style={{
                // backgroundColor: theme.n200,
                backgroundColor: select === 'true' ? theme.green : theme.n400,
                borderRadius: '50%',
                padding: 17,
                marginBottom: 10,
                justifyContent: 'center',
              }}
            >
              <CheckIcon
                color={select === 'true' ? theme.white : theme.green}
                size={30}
                strokeWidth={2}
              />
            </View>
            <Text
              style={{
                fontFamily: FONTS.regular,
                fontSize: 16,
                color: theme.n900,
              }}
            >
              {t('option_true')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => toggleOption('false')}
            activeOpacity={0.7}
            style={{
              backgroundColor: theme.n300,
              height: 200,
              borderRadius: 14,
              width: 180,
              borderWidth: 2,
              borderColor: select === 'false' ? theme.green : theme.n300,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <View
              style={{
                backgroundColor: select === 'false' ? theme.green : theme.n400,
                borderRadius: '50%',
                padding: 17,
                marginBottom: 10,
                justifyContent: 'center',
              }}
            >
              <XMarkIcon
                color={select === 'false' ? theme.white : theme.green}
                size={30}
                strokeWidth={2}
              />
            </View>
            <Text
              style={{
                fontFamily: FONTS.regular,
                fontSize: 16,
                color: theme.n900,
              }}
            >
              {t('option_false')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <PracticeBottomButtons
        title={t('skip_practice')}
        title2={t('next_question')}
        onPress={() => navigation.navigate('QuesSeven')}
      />
    </View>
  );
};

export default QuesSix;
const createStyle = (theme, darkMode) =>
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
  });
