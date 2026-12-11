import React, { useMemo, useEffect, useState, useContext } from 'react';
import { PlayIcon } from 'react-native-heroicons/solid';
import {
  View,
  StyleSheet,
  StatusBar,
  Text,
  ScrollView,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
  Modal,
  Platform,
} from 'react-native';
import { UserIcon, ArrowPathIcon } from 'react-native-heroicons/outline';

import Header from '../components/Header';
import BottomContainer from '../components/BottomContainer';
import Button from '../components/Button';
import AudioPlayer from '../components/AudioPlayer';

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
import { SpeakerContextProvider } from '../context/SpeakerContext';
import useConnectionSpeed from '../hooks/useConnectionSpeed';
import { colorScheme } from 'nativewind';

const DeviceSetup = ({ navigation }) => {
  const { pausePlayback } = useContext(SpeakerContextProvider);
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
  const [hasPlayedTestAudio, setHasPlayedTestAudio] = useState(false);
  const { networkSpeed, measureSpeed, finalSpeed, isTesting } =
    useConnectionSpeed();
  const displayedSpeed = finalSpeed ?? networkSpeed;
  const [showModal, setShowModel] = useState(false);

  const handleCameraRotation = () => {
    setBackCam(prev => !prev);
  };

  const { darkMode } = useTheme();

  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(() => createStyles(theme), [theme]);

  useEffect(() => {
    if (!hasPermission) requestPermission();
  }, [hasPermission, requestPermission]);

  useEffect(() => {
    if (currentStep !== 'network' || isTesting || displayedSpeed === null) {
      return;
    }

    setNetworkStatus('completed');
    setRetryButton(Number(displayedSpeed) < 2);
  }, [currentStep, isTesting, displayedSpeed]);

  useEffect(() => {
    measureSpeed();
  }, [measureSpeed]);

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

      await Sound.startRecorder();

      setCameraStatus('completed');
      setMicrophoneStatus('running');
      setIsMicRecording(true);

      setSelectedVisibility(null);
      setRetryButton(false);

      setCurrentStep('microphone');
    } catch (error) {
      console.log('Microphone start error:', error);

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

      const stopped = await handleStopMicCheck();
      if (stopped) {
        setSpeakerStatus('running');
        setCurrentStep('speaker');
        setSelectedVisibility(null);
        setHasPlayedTestAudio(false);
      }
    } else {
      setRetryButton(true);
    }
  };

  const handleStopMicCheck = async () => {
    if (isMicLoading || !isMicRecording) return false;

    setIsMicLoading(true);

    try {
      const recordedPath = await Sound.stopRecorder();

      console.log('Microphone recording stopped:', recordedPath);

      Sound.removeRecordBackListener();

      setIsMicRecording(false);
      setMicrophoneStatus('completed');

      setMicDuration('00:00');
      return true;
    } catch (error) {
      console.error('Stop microphone error:', error);
      return false;
    } finally {
      Sound.removeRecordBackListener();

      setIsMicLoading(false);
    }
  };

  const handleSpeakerConfirmation = async option => {
    setSelectedVisibility(option);

    if (option === 'yes') {
      setSpeakerStatus('completed');
      setNetworkStatus('running');
      setCurrentStep('network');
      setRetryButton(false);
    } else {
      setRetryButton(true);
      // Pause through the shared provider so the screen and player stay in sync.
      await pausePlayback();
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
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

  const { heading, description } = dynamicHeading();

  const checks = [
    t('camera'),
    t('microphone'),
    t('speaker'),
    t('internetConnection'),
  ];

  const getNetworkUI = (speed, testing) => {
    //calculating
    if (testing === true) {
      return (
        <View
          style={{
            backgroundColor: theme.n900,
            borderRadius: 11,
            marginTop: 20,
            marginBottom: 35,
          }}
        >
          <Text
            style={{
              color: theme.n400,
              textAlign: 'center',
              paddingVertical: 15,
              fontFamily: FONTS.regular,
              fontSize: 14,
            }}
          >
            Testing your internet connection...
          </Text>
        </View>
      );
    }
    //warning if less than 2
    if (speed !== null && Number(speed) < 2) {
      return (
        <View
          style={{
            backgroundColor: '#EBCDCD',
            borderRadius: 10,
            paddingHorizontal: 10,
            borderColor: theme.white,
            paddingVertical: 15,
            marginTop: 14,
          }}
        >
          <Text
            style={{
              color: 'red',
              textAlign: 'center',
              fontFamily: FONTS.regular,
            }}
          >
            Poor network speed. You mmight experience lag during the interview.
          </Text>
        </View>
      );
    }
    //success if GT 3
    if (speed !== null && Number(speed) > 3) {
      return (
        <View
          style={{
            backgroundColor: Colors.greenLight,
            borderRadius: 10,
            paddingHorizontal: 10,
            borderColor: theme.white,
            paddingVertical: 15,
            marginTop: 14,
          }}
        >
          <Text
            style={{
              fontFamily: FONTS.medium,
              fontSize: 13,
              color: theme.n600,
              textAlign: 'center',
            }}
          >
            Nice network speed Excellent for high-quality interview.
          </Text>
        </View>
      );
    }
  };

  return (
    <View style={styles.safeArea}>
      <StatusBar
        barStyle={darkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.n100}
      />

      <View style={styles.container}>
        {/* Header */}
        <Header heading={t('deviceSetup')} navigation={navigation} />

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
              {description}
            </Text>
          </View>
          {/* Camera, microphone, speaker, network Preview */}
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
            </View>
          ) : currentStep === 'microphone' ? (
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
          ) : currentStep === 'speaker' ? (
            <AudioPlayer
              // key={speakerPlaybackAttempt}
              audioPath={audioPath}
              theme={theme}
              onPlaybackStart={() => setHasPlayedTestAudio(true)}
            />
          ) : currentStep === 'network' ? (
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
                  fontSize: 58,
                  marginTop: 12,
                }}
              >
                {displayedSpeed !== null ? displayedSpeed : '0.0'}
              </Text>
              <Text
                style={{
                  fontFamily: FONTS.medium,
                  fontSize: 17,
                  color: theme.n700,
                }}
              >
                Mbps
              </Text>
              <Text
                style={{
                  fontFamily: FONTS.medium,
                  fontSize: 13,
                  color: theme.n700,
                }}
              >
                Download Speed
              </Text>
              <Text
                style={{
                  fontFamily: FONTS.regular,
                  fontSize: 12,
                  color: theme.n700,
                  marginTop: 3,
                }}
              >
                {isTesting ? (
                  <View
                    style={{ display: 'flex', flexDirection: 'row', gap: 8 }}
                  >
                    <ActivityIndicator
                      size={20}
                      style={{ color: theme.greenLight }}
                    />
                    <Text style={{ color: theme.green }}>
                      Running speed test, please wait...
                    </Text>
                  </View>
                ) : null}
              </Text>
            </View>
          ) : null}

          {currentStep === 'network'
            ? getNetworkUI(displayedSpeed, isTesting)
            : null}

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
                      option === 'yes' &&
                        !hasPlayedTestAudio && { opacity: 0.5 },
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
          {currentStep === 'speaker' && (
            <View style={{ marginTop: 20 }}>
              <Text style={{ fontFamily: FONTS.semiBold, color: theme.n800 }}>
                {t('speakerConfirmation')}
              </Text>

              <Text
                style={{
                  fontFamily: FONTS.regular,
                  color: theme.n700,
                  marginTop: 10,
                  marginBottom: 14,
                }}
              >
                {t('testAudioPrompt')}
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
                    disabled={
                      isMicLoading || (option === 'yes' && !hasPlayedTestAudio)
                    }
                    onPress={() => handleSpeakerConfirmation(option)}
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
                } else if (currentStep === 'speaker') {
                  setHasPlayedTestAudio(false);
                } else if (currentStep === 'network') {
                  setNetworkStatus('running');
                  await measureSpeed();
                }
              }}
              // android_ripple={null}
              style={{
                backgroundColor: theme.n900,
                paddingVertical: 10,
                borderRadius: 9,
                marginTop: 20,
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
                        ? darkMode
                          ? DarkColors.greenDark
                          : Colors.greenLight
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
        </ScrollView>

        {/* Bottom Container */}
        {cameraStatus === 'completed' &&
          microphoneStatus === 'completed' &&
          speakerStatus === 'completed' &&
          networkStatus === 'completed' &&
          displayedSpeed !== null && (
            <BottomContainer
              onPress={() => {
                setShowModel(true);
                // navigation.navigate('BeforeYouBegin');
              }}
              title="Continue"
            />
          )}
      </View>
      <Modal
        transparent={true}
        visible={showModal}
        animationType="slide"
        onRequestClose={() => setShowModel(false)}
      >
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            // opacity: 0.78,
            // backgroundColor: 'grey',
            backgroundColor: 'rgba(0,0,0,0.78)',
          }}
        >
          <View
            style={{
              width: '85%',
              padding: 20,
              backgroundColor: theme.n300,
              borderRadius: 30,
            }}
          >
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',

                padding: 15,
              }}
            >
              <View
                style={{
                  backgroundColor: darkMode
                    ? DarkColors.greenDark
                    : Colors.greenLight,
                  borderRadius: 50,
                  padding: 27,
                  marginBottom: 20,
                }}
              >
                <PlayIcon size={27} style={{ color: theme.green }} />
              </View>
              <Text
                style={{
                  color: theme.n900,
                  fontSize: 25,
                  fontFamily: FONTS.bold,
                }}
              >
                Ready to Start?
              </Text>
              <Text
                style={{
                  color: theme.n600,
                  textAlign: 'center',
                  fontFamily: FONTS.regular,
                  lineHeight: 20,
                  padding: 20,
                  fontSize: 14,
                }}
              >
                You can practice before starting your interview, or begin the
                interview directly.
              </Text>
            </View>
            <View style={{ gap: 15, marginBottom: 10 }}>
              <Button
                onPress={() => {
                  setShowModel(false);
                  navigation.navigate('BeforeYouBegin');
                }}
                title="Start Practice"
                buttonStyle={{
                  backgroundColor: theme.n400,
                  // color: 'black',
                }}
                textStyle={{
                  color: theme.n900,
                }}
              />
              <Button
                onPress={() => {
                  setShowModel(false);
                  navigation.navigate('BeforeYouBegin');
                }}
                title="Begin Interview"
              />
            </View>
          </View>
        </View>
      </Modal>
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
