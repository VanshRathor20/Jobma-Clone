import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import React, { useMemo, useState } from 'react';
import PracticeHeader from '../../components/PracticeQuestions/PracticeHeader';
import SelectedTabHeader from '../../components/PracticeQuestions/SelectedTabHeader';
import {
  CheckCircleIcon,
  LightBulbIcon,
  PresentationChartLineIcon,
  CheckIcon,
  ChevronDownIcon,
  XMarkIcon,
} from 'react-native-heroicons/outline';
import { Colors, DarkColors } from '../../theme/colors';
import { useTheme } from '../../context/ThemeContext';
import PracticeQuestionaries from '../../components/PracticeQuestions/PracticeQuestionaries';
import { useTranslation } from 'react-i18next';
import { FONTS } from '../../assets/fonts/DM_Sans';
import PracticeBottomButtons from '../../components/PracticeQuestions/PracticeBottomButtons';

const QuesEight = ({ navigation }) => {
  const { t } = useTranslation();
  const { darkMode } = useTheme();

  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(() => createStyle(theme, darkMode), [theme, darkMode]);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const answer = [
    {
      id: 1,
      title: t('communication'),
      description: t('tap_to_choose_a_match'),
      icon: t('c'),
    },
    {
      id: 2,
      title: t('teamwork'),
      description: t('tap_to_choose_a_match'),
      icon: t('t'),
    },
    {
      id: 3,
      title: t('management'),
      description: t('tap_to_choose_a_match'),
      icon: t('t'),
    },
  ];

  return (
    <View style={styles.mainContainer}>
      <PracticeHeader QuesNum={8} completion={100} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <SelectedTabHeader
          icon={<PresentationChartLineIcon size={17} color={theme.green} />}
          tab1={t('matching')}
          tab2={t('pair_up')}
        />
        <PracticeQuestionaries
          ques={t('match_soft_skills')}
          bulbIcon={<LightBulbIcon color={theme.yellow} />}
          lightingText={t('matching_instruction')}
          checkIcon={<CheckIcon color={theme.white} />}
          practiceSafeTitle={t('practice_safe_title')}
          practiceSafeDesc={t('practice_safe_description')}
        />

        <Text style={styles.answerLabel}>{t('your_answer')}</Text>

        {answer.map(i => (
          <TouchableOpacity
            key={i.id}
            activeOpacity={0.7}
            onPress={() => {
              setSelectedOption(i), setModalVisible(!modalVisible);
            }}
          >
            <View
              style={{
                backgroundColor: theme.n300,
                marginBottom: 14,
                borderWidth: 1,
                borderColor: theme.n400,
                borderRadius: 14,
                padding: 14,
              }}
            >
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <View
                  style={{ display: 'flex', flexDirection: 'row', gap: 15 }}
                >
                  <View
                    style={{
                      backgroundColor: theme.purple,
                      paddingVertical: 10,
                      paddingHorizontal: 17,
                      borderRadius: 14,
                    }}
                  >
                    <Text
                      style={{
                        color: theme.n100,
                        fontFamily: FONTS.bold,
                        fontSize: 20,
                      }}
                    >
                      {i.icon}
                    </Text>
                  </View>
                  <View style={{ gap: 3 }}>
                    <Text
                      style={{
                        fontFamily: FONTS.bold,
                        fontSize: 17,
                        color: theme.n900,
                      }}
                    >
                      {i.title}
                    </Text>
                    <Text
                      style={{
                        fontFamily: FONTS.regular,
                        fontSize: 17,
                        color: theme.n600,
                      }}
                    >
                      {i.description}
                    </Text>
                  </View>
                </View>
                <ChevronDownIcon strokeWidth={2} size={17} color={theme.n700} />
              </View>
            </View>
          </TouchableOpacity>
        ))}

        <Text
          style={{
            textAlign: 'center',
            marginTop: 20,
            fontFamily: FONTS.regular,
            color: theme.n600,
            fontSize: 15,
          }}
        >
          {t('matched_count')}
        </Text>
      </ScrollView>
      <View style={styles.bottomContainer}>
        <PracticeBottomButtons
          title={t('skip_practice')}
          title2={t('next_question')}
          onPress={() => navigation.navigate('SkipPractice')}
        />
      </View>
      {/* modal */}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalView}>
            {/* Header Row */}
            <View style={styles.headerRow}>
              <Text style={styles.headerTitle}>
                {t('match_for')} {selectedOption?.title}
              </Text>

              <Pressable onPress={() => setModalVisible(false)}>
                <XMarkIcon strokeWidth={3} color={theme.n900} size={22} />
              </Pressable>
            </View>

            {/* Options List */}
            {selectedOption?.id === 1 && (
              <>
                <Pressable style={styles.optionRow}>
                  <Text style={styles.optionText}>
                    {t('communication_description')}
                  </Text>
                  <View style={styles.radioCircle} />
                </Pressable>

                <Pressable style={styles.optionRow}>
                  <Text style={styles.optionText}>
                    {t('teamwork_description')}
                  </Text>
                  <View style={styles.radioCircle} />
                </Pressable>

                <Pressable style={[styles.optionRow, { borderBottomWidth: 0 }]}>
                  <Text style={styles.optionText}>
                    {t('management_description')}
                  </Text>
                  <View style={styles.radioCircle} />
                </Pressable>
              </>
            )}

            {selectedOption?.id === 2 && (
              <>
                <Pressable style={styles.optionRow}>
                  <Text style={styles.optionText}>
                    {t('management_description')}
                  </Text>
                  <View style={styles.radioCircle} />
                </Pressable>

                <Pressable style={styles.optionRow}>
                  <Text style={styles.optionText}>
                    {t('teamwork_description')}
                  </Text>
                  <View style={styles.radioCircle} />
                </Pressable>

                <Pressable style={[styles.optionRow, { borderBottomWidth: 0 }]}>
                  <Text style={styles.optionText}>
                    {t('communication_description')}
                  </Text>
                  <View style={styles.radioCircle} />
                </Pressable>
              </>
            )}

            {selectedOption?.id === 3 && (
              <>
                {/* Time Management modal options */}
                <Pressable style={styles.optionRow}>
                  <Text style={styles.optionText}>
                    {t('management_description')}
                  </Text>
                  <View style={styles.radioCircle} />
                </Pressable>

                <Pressable style={styles.optionRow}>
                  <Text style={styles.optionText}>
                    {t('teamwork_description')}
                  </Text>
                  <View style={styles.radioCircle} />
                </Pressable>

                <Pressable style={[styles.optionRow, { borderBottomWidth: 0 }]}>
                  <Text style={styles.optionText}>
                    {t('communication_description')}
                  </Text>
                  <View style={styles.radioCircle} />
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default QuesEight;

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
      color: theme.n400,
      fontFamily: FONTS.bold,
      marginBottom: 12,
    },
    overlay: {
      flex: 1,
      justifyContent: 'flex-end',
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    modalView: {
      width: '100%',
      backgroundColor: theme.n200,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingHorizontal: 24,
      paddingTop: 24,
      paddingBottom: 36,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    headerTitle: {
      color: theme.n900,
      fontSize: 15,
      fontWeight: '600',
    },
    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 18,
      borderBottomWidth: 1.5,
      borderBottomColor: theme.n300,
    },
    optionText: {
      flex: 1,
      color: theme.n900,
      fontSize: 16,
      lineHeight: 22,
      paddingRight: 16,
      fontFamily: FONTS.regular,
    },
    radioCircle: {
      height: 22,
      width: 22,
      borderRadius: 11,
      borderWidth: 2,
      borderColor: theme.n400,
    },
  });
