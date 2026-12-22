import React, { useMemo, useState, useEffect } from 'react';
import {
  ScrollView,
  Text,
  StyleSheet,
  View,
  TouchableOpacity,
  Platform,
  PermissionsAndroid,
} from 'react-native';

import PracticeHeader from '../../components/PracticeQuestions/PracticeHeader';
import SelectedTabHeader from '../../components/PracticeQuestions/SelectedTabHeader';
import {
  MicrophoneIcon,
  LightBulbIcon,
  CheckIcon,
} from 'react-native-heroicons/outline';
import { Colors, DarkColors } from '../../theme/colors';
import { useTheme } from '../../context/ThemeContext';
import { useTranslation } from 'react-i18next';
import PracticeQuestionaries from '../../components/PracticeQuestions/PracticeQuestionaries';
import PracticeBottomButtons from '../../components/PracticeQuestions/PracticeBottomButtons';
import { FONTS } from '../../assets/fonts/DM_Sans';
import Sound from 'react-native-nitro-sound';

const QuesTwo = ({ onRecordingComplete, navigation }) => {
  const { darkMode } = useTheme();
  const theme = darkMode ? DarkColors : Colors;
  const { t } = useTranslation();

  const styles = useMemo(
    () => createStyles(theme, darkMode),
    [theme, darkMode],
  );

  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [recordTime, setRecordTime] = useState('00:00');

  // Initial preparation state
  const [thinkTime, setThinkTime] = useState(10);
  const [hasStarted, setHasStarted] = useState(false);

  const [hasStoppedRecording, setHasStoppedRecording] = useState(false);

  const handleMicrophone = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          {
            title: 'Audio Recording Permission',
            message:
              'This app needs access to your microphone to record audio.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );

        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (error) {
        console.warn(error);
        return false;
      }
    }

    return true;
  };

  const onStartRecord = async () => {
    if (isLoading || isRecording) return;

    setIsLoading(true);

    try {
      const hasPermission = await handleMicrophone();

      if (!hasPermission) return;

      await Sound.startRecorder();

      Sound.addRecordBackListener(e => {
        setRecordTime(Sound.mmssss(Math.floor(e.currentPosition)));
      });

      setIsRecording(true);
      setHasStarted(true);
    } catch (error) {
      console.error('Failed to start recording:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const onStopRecord = async () => {
    if (!isRecording || isLoading) return;

    setIsLoading(true);

    try {
      const result = await Sound.stopRecorder();

      Sound.removeRecordBackListener();

      setIsRecording(false);

      onRecordingComplete?.(result);
    } catch (error) {
      console.error('Failed to stop recording:', error);
    } finally {
      setIsLoading(false);
      setHasStoppedRecording(true);
    }
  };

  useEffect(() => {
    if (thinkTime <= 0 || hasStarted) return;

    const interval = setInterval(() => {
      setThinkTime(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [thinkTime, hasStarted]);

  useEffect(() => {
    return () => {
      Sound.stopRecorder().catch(() => {});
      Sound.removeRecordBackListener();
    };
  }, []);

  return (
    <>
      <PracticeHeader QuesNum={2} completion={25} />

      <ScrollView style={styles.container}>
        <SelectedTabHeader
          icon={<MicrophoneIcon size={17} color={theme.green} />}
          tab1={t('voice_answer')}
          tab2={t('audio_response')}
        />

        {/* <PracticeQuestionaries
          ques={t('challenge_question')}
          lightingText={t('speaking_instruction')}
          practiceSafeTitle={t('practice_safe_title')}
          practiceSafeDesc={t('practice_safe_description')}
          bulbIcon={<LightBulbIcon size={17} color={theme.yellow} />}
          checkIcon={<CheckIcon size={17} color={theme.white} />}
        /> */}

        <Text style={styles.questionText}>{t('challenge_question')}</Text>

        {/* Tip Information */}
        <View style={styles.tipContainer}>
          <LightBulbIcon size={17} color={theme.yellow} />
          <Text style={styles.tipText}>{t('speaking_instruction')}</Text>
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

        {/* AUDIO CONTAINER */}
        <View style={styles.audioContainer}>
          {!isRecording ? (
            <>
              {/* THINK TIME*/}
              {!hasStarted && (
                <View style={styles.centerContent}>
                  <Text style={styles.thinkTitle}>{t('thinkTime')}</Text>

                  <View style={styles.timerCircle}>
                    <Text style={styles.timerText}>{thinkTime}</Text>
                  </View>

                  <Text style={styles.prepareText}>
                    {t('prepareYourAnswer')}
                  </Text>

                  <TouchableOpacity
                    onPress={onStartRecord}
                    disabled={isLoading}
                    style={styles.recordButton}
                    activeOpacity={0.8}
                  >
                    <View style={styles.recordButtonDot} />
                    <Text style={styles.recordButtonText}>
                      {isLoading ? 'Starting...' : t('startRecording')}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
              {/* RECORDING FINISHED */}
              {/* {hasStarted && (
                <View style={styles.centerContent}>
                  <Text style={styles.prepareText}>Recording completed</Text>
                </View>
              )} */}
            </>
          ) : (
            <>
              {/* RECORDING TIMER */}
              <View style={styles.recordingTimer}>
                <View style={styles.recordButtonDot} />
                <Text style={styles.recordingTimerText}>{recordTime}</Text>
              </View>

              {/* CENTER RECORDING CONTENT */}
              {/* <View style={styles.centerContent}>
                <View style={styles.recordingCircle}>
                  <MicrophoneIcon size={48} color={theme.green} />
                </View>

                <Text style={styles.recordingTitle}>Recording...</Text>

                <Text style={styles.prepareText}>Speak your answer</Text>
              </View> */}
              <Text style={{ color: theme.n400 }}>
                Microphone is recording...
              </Text>

              {/* STOP BUTTON */}
              <TouchableOpacity
                onPress={onStopRecord}
                disabled={isLoading}
                style={styles.stopButton}
                activeOpacity={0.8}
              >
                <View style={styles.stopIcon} />
                <Text style={styles.stopButtonText}>
                  {isLoading ? 'Stopping...' : t('stop')}
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </ScrollView>

      <PracticeBottomButtons
        disabled={!hasStoppedRecording || isLoading}
        title={t('skip_practice')}
        title2={t('nextQuestion')}
        onPress={() => navigation.navigate('QuesThree')}
      />
    </>
  );
};

export default QuesTwo;

const createStyles = (theme, darkMode) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.n200,
      paddingHorizontal: 19,
      paddingTop: 20,
      paddingBottom: 15,
    },

    audioContainer: {
      backgroundColor: '#101114',
      height: 300,
      width: '100%',
      borderRadius: 14,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
    },

    // Center all content
    centerContent: {
      flex: 1,
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
    },

    thinkTitle: {
      fontSize: 14,
      letterSpacing: 1.5,
      color: '#929297',
      fontFamily: FONTS.bold,
      marginBottom: 20,
    },

    timerCircle: {
      height: 125,
      width: 125,
      borderRadius: 100,
      borderWidth: 7,
      borderColor: theme.green,
      alignItems: 'center',
      justifyContent: 'center',
    },

    timerText: {
      fontSize: 48,
      color: theme.green,
      fontFamily: FONTS.bold,
    },

    prepareText: {
      color: '#A4A4A8',
      fontSize: 14,
      fontFamily: FONTS.medium,
      marginTop: 18,
    },

    recordButton: {
      marginTop: 22,
      minWidth: 150,
      height: 40,
      paddingHorizontal: 15,
      borderRadius: 30,
      backgroundColor: '#EB494F',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      position: 'absolute',
      right: 13,
      bottom: 10,
    },

    recordButtonDot: {
      height: 10,
      width: 10,
      borderRadius: 20,
      backgroundColor: '#FFFFFF',
    },

    recordButtonText: {
      fontSize: 12,
      color: '#FFFFFF',
      fontFamily: FONTS.medium,
    },

    recordingTimer: {
      position: 'absolute',
      top: 16,
      left: 16,
      height: 32,
      minWidth: 76,
      paddingHorizontal: 12,
      borderRadius: 20,
      backgroundColor: theme.danger,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      zIndex: 10,
    },

    recordingTimerText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '600',
    },

    recordingCircle: {
      height: 110,
      width: 110,
      borderRadius: 100,
      borderWidth: 5,
      borderColor: theme.green,
      alignItems: 'center',
      justifyContent: 'center',
    },

    recordingTitle: {
      fontSize: 17,
      color: theme.green,
      fontFamily: FONTS.bold,
      marginTop: 15,
    },

    stopButton: {
      position: 'absolute',
      bottom: 16,
      right: 16,
      height: 40,
      minWidth: 90,
      paddingHorizontal: 16,
      borderRadius: 25,
      backgroundColor: '#E53935',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 9,
      zIndex: 10,
      elevation: 4,
    },

    stopIcon: {
      width: 10,
      height: 10,
      backgroundColor: '#FFFFFF',
      borderRadius: 2,
    },

    stopButtonText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '600',
    },
    questionText: {
      fontSize: 19,
      lineHeight: 31,
      color: theme.n800,
      fontFamily: FONTS.medium,
      marginBottom: 16,
    },

    // Tip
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
