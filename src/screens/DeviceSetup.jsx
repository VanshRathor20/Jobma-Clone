import React, { useMemo, useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Text,
  ScrollView,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
} from 'react-native';
// import AudioPlayer from '../components/AudioPlayer/AudioPlayer';
import { UserIcon, ArrowPathIcon } from 'react-native-heroicons/outline';

import Header from '../components/Header';
import BottomContainer from '../components/BottomContainer';

import { useTheme } from '../context/ThemeContext';
import { Colors, DarkColors } from '../theme/colors';
import { useTranslation } from 'react-i18next';
import {
  Camera,
  useCameraPermission,
  useCameraDevice,
  useMicrophonePermission,
} from 'react-native-vision-camera';

// import { PermissionsAndroid, Platform } from 'react-native';
import Sound from 'react-native-nitro-sound';
import { FONTS } from '../assets/fonts/DM_Sans';
import Button from '../components/Button';

const DeviceSetup = ({ navigation }) => {
  const { t } = useTranslation();

  const {
    hasPermission: hasCameraPermission,
    requestPermission: requestCameraPermission,
  } = useCameraPermission();

  const {
    hasPermission: hasMicPermission,
    requestPermission: requestMicPermission,
  } = useMicrophonePermission();
  const { hasPermission, requestPermission } = useCameraPermission();

  const [frontCam, setBackCam] = useState(true);
  const device = useCameraDevice(frontCam ? 'front' : 'back');
  const [isActive, setIsActive] = useState(true);
  const [selectedVisibility, setSelectedVisibility] = useState(null);

  const [cameraStatus, setCameraStatus] = useState('running');
  const [currentStep, setCurrentStep] = useState('camera');
  const [microphoneStatus, setMicrophoneStatus] = useState('pending');
  const [speakerStatus, setSpeakerStatus] = useState('pending');
  const [networkStatus, setNetworkStatus] = useState('pending');
  const [isMicLoading, setIsMicLoading] = useState(false);
  const [isMicRecording, setIsMicRecording] = useState(false);
  const [micDuration, setMicDuration] = useState('00:00');
  const [retryButton, setRetryButton] = useState(false);

  // const { heading, description } = dynamicHeading();
  const handleCameraRotation = () => {
    setBackCam(prev => !prev);
  };

  const { darkMode } = useTheme();

  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(() => createStyles(theme), [darkMode]);

  useEffect(() => {
    if (!hasPermission) requestPermission();
  }, [hasPermission, requestPermission]);

  // camera permission
  if (!hasPermission) {
    return (
      <View style={styles.safeArea}>
        <Text>Camera permission is required.</Text>
      </View>
    );
  }

  if (!device) {
    return (
      <View style={styles.safeArea}>
        <Text>No camera available.</Text>
      </View>
    );
  }

  // Add microphone permission and recording functions

  // Start microphone check
  const handleStartMicCheck = async () => {
    if (isMicLoading || isMicRecording) return;

    setIsMicLoading(true);

    try {
      let permissionGranted = hasMicPermission;
      if (!permissionGranted) {
        permissionGranted = await requestMicPermission();
      }
      if (!permissionGranted) {
        setMicrophoneStatus('pending');
        setIsMicRecording(false);
        console.log('Microphone permission denied');
        return;
      }
      Sound.addRecordBackListener(e => {
        setMicDuration(Sound.mmssss(Math.floor(e.currentPosition)).slice(0, 5));
      });

      // 5. Start recording and wait for native operation
      await Sound.startRecorder();

      // 6. Update states after successful recording start
      setCameraStatus('completed');
      setMicrophoneStatus('running');
      setIsMicRecording(true);

      setSelectedVisibility(null);
      setRetryButton(false);

      // 7. Navigate to microphone screen
      setCurrentStep('microphone');
    } catch (error) {
      console.log('Microphone start error:', error);

      // Remove listener if recording failed
      Sound.removeRecordBackListener();

      setMicrophoneStatus('pending');
      setIsMicRecording(false);
    } finally {
      setIsMicLoading(false);
    }
  };

  // Handle microphone confirmation
  const handleMicrophoneConfirmation = async option => {
    setSelectedVisibility(option);

    if (option === 'yes') {
      setRetryButton(false);

      // Stop the current recording
      await handleStopMicCheck();
    } else {
      // User wants to retry microphone test
      setRetryButton(true);
    }
  };

  // Stop microphone recording
  const handleStopMicCheck = async () => {
    if (isMicLoading || !isMicRecording) return;

    setIsMicLoading(true);

    try {
      // Stop recording and wait for native operation
      const recordedPath = await Sound.stopRecorder();

      console.log('Microphone recording stopped:', recordedPath);

      // Remove recording progress listener
      Sound.removeRecordBackListener();

      // Update states after successful stop
      setIsMicRecording(false);
      setMicrophoneStatus('completed');

      setMicDuration('00:00');
    } catch (error) {
      console.log('Stop microphone error:', error);
    } finally {
      // Ensure listener is removed even if stopping fails
      Sound.removeRecordBackListener();

      setIsMicLoading(false);
    }
  };

  const dynamicHeading = () => {
    switch (currentStep) {
      case 'camera':
        return {
          heading: t('cameraCheck'),
          description: t('cameraPara'),
        };

      case 'microphone':
        return {
          heading: t('micCheck'),
          description: t('micPara'),
        };
      case 'speaker':
        return {
          heading: t('speakerCheck'),
          description: t('speakerPara'),
        };
      case 'network':
        return {
          heading: t('networkCheck'),
          description: t('networkPara'),
        };
      default:
        return {
          heading: '',
          description: '',
        };
    }
  };
  const audioPath =
    'https://www.epidemicsound.com/music/tracks/22499eef-648b-4c2b-80a2-56a6e92acb5b/';
  const { heading, description } = dynamicHeading();

  const checks = [
    t('camera'),
    t('microphone'),
    t('speaker'),
    t('internetConnection'),
  ];

  return (
    <View style={styles.safeArea}>
      <StatusBar
        barStyle={darkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.n100}
      />

      <View style={styles.container}>
        {/* Header */}
        <Header heading={t('deviceSetup')} navigation={navigation} />

        {/* Progress Bar */}
        {/* <ProgressBar completion="14%" /> */}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={{ marginBottom: 10 }}>
            <Text
              style={{
                color: theme.n800,
                fontFamily: FONTS.medium,
                fontSize: 22,
              }}
            >
              {/* {t('cameraCheck')} */}

              {/* dynamic heading */}
              {/* {currentStep === 'camera' ? t('cameraCheck') : t('micCheck')} */}

              {heading}
            </Text>

            <Text
              style={{
                fontFamily: FONTS.regular,
                fontSize: 15,
                marginTop: 8,
                color: theme.n800,
              }}
            >
              {/* dynamic sub heading */}
              {/* {t('cameraPara')} */}
              {/* {currentStep === 'camera' ? t('cameraPara') : t('micPara')} */}
              {description}
            </Text>
          </View>
          {/* Camera Preview */}
          {currentStep == 'camera' ? (
            <View style={styles.cameraContainer}>
              <Camera style={{ flex: 1 }} isActive={isActive} device={device} />

              {/* rotate camera icon */}
              <TouchableOpacity
                style={styles.cameraRotate}
                onPress={handleCameraRotation}
              >
                <ArrowPathIcon size={25} color="white" />
              </TouchableOpacity>

              {/* <View style={styles.cameraOverlay} pointerEvents="none">
              <View style={styles.liveBadge}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>{t('cameraLive')}</Text>
              </View>

              <Text style={styles.cameraIcon}>
                <UserIcon color={theme.n500} size={60} />
              </Text>

              <Text style={styles.cameraLabel}>{t('cameraPreview')}</Text>
            </View> */}
            </View>
          ) : (
            <View
              style={{
                height: 190,
                backgroundColor: theme.n300,
                borderRadius: 15,
                justifyContent: 'center',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: theme.n500,
              }}
            >
              <Text
                style={{
                  color: theme.n800,
                  fontFamily: FONTS.semiBold,
                  fontSize: 18,
                  marginTop: 12,
                }}
              >
                mic access ho gaya
              </Text>
            </View>
          )}
          {/* device confirmation yea or no  */}
          {currentStep === 'camera' && (
            <View style={{ marginTop: 20 }}>
              <Text style={{ fontFamily: FONTS.semiBold, color: theme.n800 }}>
                {t('cameraConfirmation')}
              </Text>

              <View
                style={{
                  marginTop: 10,
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  marginBottom: 30,
                }}
              >
                {['yes', 'no'].map(option => (
                  <TouchableOpacity
                    key={option}
                    onPress={() => {
                      setSelectedVisibility(option);

                      if (option === 'yes') {
                        setRetryButton(false);
                        handleStartMicCheck();
                      } else {
                        setRetryButton(true);
                        // setRetryButton(false);
                      }
                    }}
                    disabled={isMicLoading}
                    style={[
                      {
                        backgroundColor: theme.n300,
                        borderWidth: 1.2,
                        paddingLeft: 12,
                        height: 48,
                        width: 180,
                        borderRadius: 10,
                        borderColor: theme.n500,
                        flexDirection: 'row',
                        gap: 10,
                        alignItems: 'center',
                      },
                      selectedVisibility === option && {
                        backgroundColor: theme.greenLight,
                        borderColor: theme.green,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.radioOuter,
                        selectedVisibility === option &&
                          styles.radioOuterSelected,
                      ]}
                    >
                      {selectedVisibility === option && (
                        <View style={styles.radioInner} />
                      )}
                    </View>

                    <Text
                      style={{ color: theme.n800, fontFamily: FONTS.regular }}
                    >
                      {option === 'yes' ? 'Yes' : 'No'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
          // Microphone confirmation
          {currentStep === 'microphone' && (
            <View style={{ marginTop: 20 }}>
              <Text style={{ fontFamily: FONTS.semiBold, color: theme.n800 }}>
                {t('micConfirmation')}
              </Text>

              <View
                style={{
                  marginTop: 10,
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  marginBottom: 30,
                }}
              >
                {['yes', 'no'].map(option => (
                  <TouchableOpacity
                    key={option}
                    disabled={isMicLoading}
                    onPress={() => handleMicrophoneConfirmation(option)}
                    style={[
                      {
                        backgroundColor: theme.n300,
                        borderWidth: 1.2,
                        paddingLeft: 12,
                        height: 48,
                        width: 180,
                        borderRadius: 10,
                        borderColor: theme.n500,
                        flexDirection: 'row',
                        gap: 10,
                        alignItems: 'center',
                      },
                      selectedVisibility === option && {
                        backgroundColor: theme.greenLight,
                        borderColor: theme.green,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.radioOuter,
                        selectedVisibility === option &&
                          styles.radioOuterSelected,
                      ]}
                    >
                      {selectedVisibility === option && (
                        <View style={styles.radioInner} />
                      )}
                    </View>

                    <Text
                      style={{ color: theme.n800, fontFamily: FONTS.regular }}
                    >
                      {option === 'yes' ? 'Yes' : 'No'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
          // speaker confirmation
          {/* {currentStep === 'speaker' && (
            <View style={{ marginTop: 20 }}>
              <Text style={{ fontFamily: FONTS.semiBold, color: theme.n800 }}>
                {t('micConfirmation')}
              </Text>

              <View
                style={{
                  marginTop: 10,
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  marginBottom: 30,
                }}
              >
                {['yes', 'no'].map(option => (
                  <TouchableOpacity
                    key={option}
                    disabled={isMicLoading}
                    onPress={() => handleMicrophoneConfirmation(option)}
                    style={[
                      {
                        backgroundColor: theme.n300,
                        borderWidth: 1.2,
                        paddingLeft: 12,
                        height: 48,
                        width: 180,
                        borderRadius: 10,
                        borderColor: theme.n500,
                        flexDirection: 'row',
                        gap: 10,
                        alignItems: 'center',
                      },
                      selectedVisibility === option && {
                        backgroundColor: theme.greenLight,
                        borderColor: theme.green,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.radioOuter,
                        selectedVisibility === option &&
                          styles.radioOuterSelected,
                      ]}
                    >
                      {selectedVisibility === option && (
                        <View style={styles.radioInner} />
                      )}
                    </View>

                    <Text
                      style={{ color: theme.n800, fontFamily: FONTS.regular }}
                    >
                      {option === 'yes' ? 'Yes' : 'No'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )} */}
          {retryButton && (
            <Pressable
              onPress={async () => {
                setRetryButton(false);
                setSelectedVisibility(null);

                if (currentStep === 'camera') {
                  setCameraStatus('running');

                  setIsActive(false);

                  setTimeout(() => {
                    setIsActive(true);
                  }, 300);
                } else if (currentStep === 'microphone') {
                  if (isMicRecording) {
                    await handleStopMicCheck();
                  }

                  setMicrophoneStatus('pending');
                  setMicDuration('00:00');

                  await handleStartMicCheck();
                }
              }}
              // android_ripple={null}
              style={{
                backgroundColor: theme.n900,
                paddingVertical: 10,
                borderRadius: 9,
              }}
            >
              <Text
                style={{
                  color: theme.n200,
                  textAlign: 'center',
                  fontFamily: FONTS.medium,
                  fontSize: 16,
                }}
              >
                Retry
              </Text>
            </Pressable>
          )}
          {/* <View
            style={{
              backgroundColor: Colors.greenLight,
              marginTop: 18,
              paddingHorizontal: 15,
              paddingVertical: 17,
              borderRadius: 13,
              fontFamily: FONTS.regular,
              marginBottom: 27,
            }}
          >
            <Text style={{ color: Colors.green }}>
              Nice network speed. Excellent for high-quality interview.
            </Text>
          </View> */}
          <Text style={styles.sectionTitle}>{t('systemChecks')} </Text>
          <View
            style={{
              borderRadius: 18,
              overflow: 'hidden',
              borderWidth: 0.8,
              borderColor: theme.n500,
              backgroundColor: theme.n300,
            }}
          >
            {/* system checks dynamic */}
            {checks.map((item, index) => {
              const statusList = [
                cameraStatus,
                microphoneStatus,
                speakerStatus,
                networkStatus,
              ];

              const status = statusList[index];

              const isRunning = status === 'running';
              const isCompleted = status === 'completed';

              return (
                <View
                  key={index}
                  style={[
                    styles.checkCard,
                    index !== checks.length - 1 && {
                      borderBottomWidth: 0.8,
                      borderBottomColor: theme.n500,
                    },
                  ]}
                >
                  <Text style={styles.checkText}>{item}</Text>

                  <View
                    style={{
                      backgroundColor: isRunning
                        ? theme.green
                        : isCompleted
                        ? theme.greenLight
                        : theme.n400,
                      paddingHorizontal: 9,
                      paddingVertical: 4,
                      borderRadius: 50,
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    {isRunning ? (
                      <ActivityIndicator size={9} color="#ffffff" />
                    ) : (
                      <View
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: 50,
                          backgroundColor: isCompleted
                            ? theme.green
                            : theme.n700,
                        }}
                      />
                    )}

                    <Text
                      style={{
                        color: isRunning
                          ? '#ffffff'
                          : isCompleted
                          ? theme.green
                          : theme.n800,
                        fontFamily: FONTS.regular,
                        fontSize: 12,
                      }}
                    >
                      {isRunning
                        ? 'Running'
                        : isCompleted
                        ? 'Passed'
                        : 'Pending'}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
          {/* Information */}
          {/* <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>
              <LightBulbIcon color={theme.green} size={20} />
            </Text>

            <Text style={styles.infoText}>{t('bestExperience')}</Text>
          </View> */}
        </ScrollView>

        {/* Bottom Container */}
        <BottomContainer
          onPress={() => navigation.navigate('BeforeYouBegin')}
          title="Continue"
        />
      </View>
      {/* <AudioPlayer audioPath={audioPath} /> */}
    </View>
  );
};

export default DeviceSetup;

const createStyles = theme =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.n100,
    },

    container: {
      flex: 1,
      backgroundColor: theme.n200,
    },

    scrollContent: {
      paddingHorizontal: 14,
      paddingTop: 14,
      paddingBottom: 12,
      flexGrow: 1,
      backgroundColor: theme.n200,
    },

    cameraContainer: {
      width: '100%',
      height: 190,
      borderRadius: 15,
      overflow: 'hidden',
      backgroundColor: theme.n200,
      position: 'relative',
      marginBottom: 12,
      marginTop: 10,
      borderWidth: 0.6,
      borderColor: theme.n500,
    },

    cameraOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: theme.n800,
      justifyContent: 'center',
      alignItems: 'center',
      height: '100%',
    },

    liveBadge: {
      position: 'absolute',
      top: 15,
      left: 15,
      backgroundColor: theme.green,
      paddingHorizontal: 13,
      paddingVertical: 5,
      borderRadius: 15,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
    },

    liveDot: {
      width: 7,
      height: 7,
      backgroundColor: theme.white,
      borderRadius: 5,
      marginRight: 5,
    },

    liveText: {
      color: theme.white,
      fontSize: 12,
      fontWeight: '600',
    },

    cameraIcon: {
      fontSize: 34,
      color: theme.n500,
    },

    cameraLabel: {
      fontSize: 15,
      color: theme.n600,
      marginTop: 5,
      fontWeight: '450',
    },
    cameraRotate: {
      position: 'absolute',
      bottom: 12,
      right: 12,
      backgroundColor: 'black',
      width: 45,
      height: 45,
      borderRadius: 50,
      alignItems: 'center',
      justifyContent: 'center',
      opacity: 0.6,
    },

    // gfdsdfgfd

    radioOptionSelected: {
      borderColor: theme.green,
    },

    radioOuterSelected: {
      borderColor: theme.green,
    },

    radioInner: {
      width: 12,
      height: 12,
      borderRadius: 50,
      backgroundColor: DarkColors.green,
    },

    radioOuter: {
      marginLeft: 5,
      width: 25,
      height: 25,
      borderRadius: 50,
      borderWidth: 2.5,
      borderColor: theme.n400,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 8,
    },

    sectionTitle: {
      fontSize: 15,
      color: theme.n800,
      marginBottom: 15,
      marginTop: 10,
      fontFamily: FONTS.bold,
    },

    // checkCard: {
    //   minHeight: 60,
    //   borderWidth: 0.5,
    //   borderColor: theme.n500,
    //   paddingHorizontal: 14,
    //   flexDirection: 'row',
    //   alignItems: 'center',
    //   backgroundColor: theme.n300,
    //   // borderRadius: 10,
    // },
    checkCard: {
      minHeight: 57,
      paddingHorizontal: 17,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.n300,
    },
    // checkIcon: {
    //   width: 40,
    //   height: 40,
    //   backgroundColor: theme.greenLight,
    //   borderRadius: 10,
    //   justifyContent: 'center',
    //   alignItems: 'center',
    //   marginRight: 10,
    // },

    // checkMark: {
    //   color: theme.green,
    //   fontSize: 15,
    //   fontWeight: '600',
    // },

    checkText: {
      flex: 1,
      fontSize: 14,
      color: theme.n800,
      fontFamily: FONTS.regular,
    },

    readyText: {
      fontSize: 12,
      color: theme.n800,
      fontFamily: FONTS.regular,
      alignContent: 'center',
      justifyContent: 'center',
    },

    // infoBox: {
    //   backgroundColor: theme.greenLight,
    //   borderColor: theme.n300,
    //   borderWidth: 1,
    //   borderRadius: 15,
    //   marginTop: 4,
    //   paddingHorizontal: 15,
    //   paddingVertical: 15,
    //   flexDirection: 'row',
    //   alignItems: 'center',
    //   gap: 15,
    //   marginBottom: -9,
    // },

    // infoIcon: {
    //   color: theme.green,
    //   margin: 6,
    // },

    // infoText: {
    //   flex: 1,
    //   fontSize: 14,
    //   lineHeight: 20,
    //   color: theme.n700,
    //   letterSpacing: 0.5,
    // },
  });
