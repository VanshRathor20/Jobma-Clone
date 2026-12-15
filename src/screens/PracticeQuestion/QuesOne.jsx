import React, { useEffect, useMemo, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Button,
} from 'react-native';

import {
  VideoCameraIcon,
  LightBulbIcon,
  CheckIcon,
  ArrowPathIcon,
} from 'react-native-heroicons/outline';

import PracticeHeader from '../../components/PracticeQuestions/PracticeHeader';
import PracticeBottomButtons from '../../components/PracticeQuestions/PracticeBottomButtons';

import { useTheme } from '../../context/ThemeContext';
import { Colors, DarkColors } from '../../theme/colors';
import { useTranslation } from 'react-i18next';
import { FONTS } from '../../assets/fonts/DM_Sans';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
} from 'react-native-vision-camera';
import { uses24HourClock } from 'react-native-localize';
import useTimer from '../../hooks/useTimer';

const QuestionScreen = ({ navigation }) => {
  const { t } = useTranslation();

  const { darkMode } = useTheme();

  const { startTimer, setTime, remainingTime, clearTime } = useTimer();

  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(
    () => createStyles(theme, darkMode),
    [theme, darkMode],
  );

  const getThinkTime = () => {
    return 10;
  };

  const getRecordingTime = () => {
    return 10;
  };

  useEffect(() => {
    const thinkTime = getThinkTime();

    if (thinkTime > 0) {
      setTime(thinkTime);
      startTimer();
    }
  }, []);

  useEffect(() => {
    if (remainingTime == 0 && isCameraActive) {
      handleCameraOff();
      return;
    }

    if (remainingTime == 0) {
      clearTime();
      const recordingTime = getRecordingTime();
      setTime(recordingTime);
      setIsCameraActive(true);
      startTimer();
    }
  }, [remainingTime]);

  const [selectedTab, setSelectedTab] = useState('question');
  const [secondLeft, setSecondLeft] = useState(60);
  const [cameraPosition, setCameraPosition] = useState('front');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const { hasPermission, requestPermission } = useCameraPermission();
  const [secondIncrease, setSecondIncrease] = useState(0);
  const device = useCameraDevice(cameraPosition);

  // useEffect(() => {
  //   if (secondLeft <= 0) {
  //     return;
  //   }
  //   const timeOut = setInterval(() => {
  //     setSecondLeft(secondLeft - 1);
  //   }, 1000);
  //   return () => clearInterval(timeOut);
  // }, [secondLeft]);

  // useEffect(() => {
  //   if (secondIncrease >= 60) {
  //     setIsCameraActive(false);
  //   }
  //   const timeInce = setInterval(() => {
  //     setSecondIncrease(secondIncrease + 1);
  //   }, 1000);
  //   return () => clearInterval(timeInce);
  // }, [secondIncrease]);

  const handleCameraOn = () => {
    setIsCameraActive(true);
  };

  const handleCameraOff = () => {
    setIsCameraActive(false);
    clearTime();
  };

  useEffect(() => {
    if (!hasPermission) requestPermission();
  }, [hasPermission, requestPermission]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor={theme.n200}
        barStyle={darkMode ? 'light-content' : 'dark-content'}
      />

      <View style={styles.container}>
        {/* Header */}
        <PracticeHeader />
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Tabs */}
          <View style={styles.tabsContainer}>
            <View style={styles.videoIconBox}>
              <VideoCameraIcon size={17} color={theme.green} />
            </View>

            <TouchableOpacity
              activeOpacity={1}
              onPress={() => setSelectedTab('question')}
              style={[
                styles.tabButton,
                selectedTab === 'question' && styles.selectedTab,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === 'question' && styles.selectedTabText,
                ]}
              >
                {t('videoQuestion')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={1}
              onPress={() => setSelectedTab('response')}
              style={[
                styles.tabButton,
                selectedTab === 'response' && styles.selectedTab,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === 'response' && styles.selectedTabText,
                ]}
              >
                Video Question
              </Text>
            </TouchableOpacity>
          </View>

          {/* Question */}
          <Text style={styles.questionText}>{t('tellUsAboutYourself')}</Text>

          {/* Lighting Information */}
          <View style={styles.tipContainer}>
            <LightBulbIcon size={19} color={darkMode ? '#F3C95E' : '#DDAE32'} />

            <Text style={styles.tipText}>{t('lightingTip')}</Text>
          </View>

          {/* Practice Information */}
          <View style={styles.infoContainer}>
            <View style={styles.checkIconContainer}>
              <CheckIcon size={20} color="#FFFFFF" />
            </View>

            <View style={styles.infoContent}>
              <Text style={styles.infoHeading}>{t('practiceSafeSpace')}</Text>

              <Text style={styles.infoText}>{t('practiceQuestionInfo')}</Text>
            </View>
          </View>

          {/* Camera / Think Time UI */}
          <View style={styles.cameraContainer}>
            {isCameraActive && hasPermission && device != null && (
              <View style={StyleSheet.absoluteFill}>
                <Camera
                  style={StyleSheet.absoluteFill}
                  device={device}
                  isActive={isCameraActive}
                />

                {/* Recording Timer */}
                <View style={styles.recordingTimer}>
                  <View style={styles.recordButtonDot} />
                  <Text style={styles.recordingTimerText}>
                    00:{String(secondLeft - remainingTime).padStart(2, '0')}
                  </Text>
                </View>

                {/* Stop Button */}
                <TouchableOpacity
                  onPress={handleCameraOff}
                  style={styles.stopButton}
                  activeOpacity={0.8}
                >
                  <View style={styles.stopIcon} />
                  <Text style={styles.stopButtonText}>Stop</Text>
                </TouchableOpacity>
              </View>
            )}

            {!isCameraActive && (
              <>
                <TouchableOpacity style={styles.rotateButton} activeOpacity={1}>
                  <ArrowPathIcon size={23} color="#FFFFFF" />
                </TouchableOpacity>

                <View style={styles.thinkTimeContent}>
                  <Text style={styles.thinkTitle}>{t('thinkTime')}</Text>

                  <View style={styles.timerCircle}>
                    <Text style={styles.timerText}>{remainingTime}</Text>
                  </View>

                  <Text style={styles.prepareText}>
                    {t('prepareYourAnswer')}
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={handleCameraOn}
                  style={styles.recordButton}
                  activeOpacity={1}
                >
                  <View style={styles.recordButtonDot} />
                  <Text style={styles.recordButtonText}>
                    {t('startRecording')}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </ScrollView>

        {/* Bottom Buttons */}
        <PracticeBottomButtons
          title={t('skipPractice')}
          title2={t('nextQuestion')}
        />
      </View>
    </SafeAreaView>
  );
};

export default QuestionScreen;

const createStyles = (theme, darkMode) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.n100,
    },

    container: {
      flex: 1,
      backgroundColor: theme.n200,
    },

    // Scroll
    scrollContent: {
      paddingHorizontal: 19,
      paddingTop: 20,
      paddingBottom: 15,
      flexGrow: 1,
    },

    // Tabs
    tabsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 17,
    },

    videoIconBox: {
      width: 38,
      height: 38,
      borderRadius: 13,
      backgroundColor: darkMode ? '#164A36' : '#DDF9E9',
      alignItems: 'center',
      justifyContent: 'center',
    },

    tabButton: {
      paddingHorizontal: 15,
      height: 30,
      borderRadius: 30,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.n300,
      borderWidth: 1,
      borderColor: theme.n500,
    },

    selectedTab: {
      backgroundColor: darkMode ? '#29203E' : '#F4EEFF',
      // borderColor: '#9860D8',
      borderColor: theme.purple,
      borderWidth: 1.2,
    },

    tabText: {
      fontSize: 12,
      color: theme.n800,
      fontFamily: FONTS.medium,
    },

    selectedTabText: {
      color: darkMode ? '#C49AF5' : '#8551C1',
    },

    // Question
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

    // Camera / Think container
    cameraContainer: {
      width: '100%',
      height: 435,
      borderRadius: 10,
      backgroundColor: '#101114',
      overflow: 'hidden',
      position: 'relative',
      alignItems: 'center',
      justifyContent: 'center',
    },

    rotateButton: {
      position: 'absolute',
      top: 15,
      right: 14,
      height: 45,
      width: 45,
      borderRadius: 50,
      backgroundColor: 'rgba(0,0,0,0.75)',
      alignItems: 'center',
      justifyContent: 'center',
    },

    thinkTimeContent: {
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
      top: '25%',
    },

    thinkTitle: {
      fontSize: 14,
      letterSpacing: 1.5,
      color: '#929297',
      fontFamily: FONTS.bold,
      marginBottom: 25,
    },

    timerCircle: {
      height: 135,
      width: 135,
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
      marginTop: 24,
    },

    // Record button
    recordButton: {
      position: 'absolute',
      bottom: 17,
      right: 16,
      minWidth: 150,
      height: 37,
      paddingHorizontal: 10,
      borderRadius: 30,
      backgroundColor: '#EB494F',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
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
  });
