import { View, Text, ScrollView, StyleSheet, TextInput } from 'react-native';
import React, { useMemo } from 'react';
import PracticeHeader from '../../components/PracticeQuestions/PracticeHeader';
import SelectedTabHeader from '../../components/PracticeQuestions/SelectedTabHeader';
import PracticeBottomButtons from '../../components/PracticeQuestions/PracticeBottomButtons';
import {
  TableCellsIcon,
  CheckIcon,
  LightBulbIcon,
} from 'react-native-heroicons/outline';
import { FONTS } from '../../assets/fonts/DM_Sans';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../context/ThemeContext';
import { Colors, DarkColors } from '../../theme/colors';
import PracticeQuestionaries from '../../components/PracticeQuestions/PracticeQuestionaries';

const QuesSeven = ({ navigation }) => {
  const { t } = useTranslation();
  const { darkMode } = useTheme();
  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(() => createStyle(theme, darkMode), [theme, darkMode]);

  return (
    <View style={styles.mainContainer}>
      <PracticeHeader QuesNum={7} completion={85} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <SelectedTabHeader
          icon={<TableCellsIcon size={17} color={theme.green} />}
          tab1="Fill in the Blanks"
          tab2="Concept Recall"
        />

        <PracticeQuestionaries
          ques="Fill in your answers in the given blanks."
          bulbIcon={<LightBulbIcon size={17} color={theme.yellow} />}
          checkIcon={<CheckIcon size={17} color={theme.white} />}
          practiceSafeTitle={t('practice_safe_title')}
          practiceSafeDesc={t('practice_safe_description')}
          lightingText="Fill in all the blanks. Each blank is scored independently, and there's no penalty for incorrect answers."
        />

        <Text style={styles.answerLabel}>{t('your_answer')}</Text>

        <View
          style={{
            height: 130,
            backgroundColor: theme.n300,
            borderRadius: 13,
            justifyContent: 'center',
            paddingHorizontal: 10,
            gap: 10,
          }}
        >
          {/* First line */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <Text style={{ fontFamily: FONTS.regular, color: theme.n900 }}>
              A strong work ethic involves being
            </Text>

            <TextInput
              style={{
                width: 130,
                height: 38,
                borderRadius: 10,
                borderWidth: 1,
                borderColor: theme.n400,
                textAlign: 'center',
                padding: 0,
                fontFamily: FONTS.regular,
              }}
            />
          </View>

          {/* Second line */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Text style={{ fontFamily: FONTS.regular, color: theme.n900 }}>
              and
            </Text>

            <TextInput
              style={{
                width: 130,
                height: 38,
                borderRadius: 10,
                borderWidth: 1,
                borderColor: theme.n400,
                textAlign: 'center',
                padding: 0,
                fontFamily: FONTS.regular,
              }}
            />

            <Text style={{ fontFamily: FONTS.regular, color: theme.n900 }}>
              to completing tasks.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomContainer}>
        <PracticeBottomButtons
          title={t('skip_practice')}
          title2={t('next_question')}
          onPress={() => navigation.navigate('QuesEight')}
        />
      </View>
    </View>
  );
};

export default QuesSeven;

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
    answerLabel: {
      fontSize: 12,
      letterSpacing: 1,
      color: darkMode ? '#9299A5' : '#A0A5AE',
      fontFamily: FONTS.bold,
      marginBottom: 12,
    },
  });
