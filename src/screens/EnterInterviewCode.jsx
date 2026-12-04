import React, { useState, useMemo } from 'react';

import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

import {
  ChevronLeftIcon,
  InformationCircleIcon,
  ShieldCheckIcon,
  ShieldExclamationIcon,
} from 'react-native-heroicons/outline';

import BottomContainer from '../components/BottomContainer';

import { useTheme } from '../context/ThemeContext';
import { Colors, DarkColors } from '../theme/colors';
import { useTranslation } from 'react-i18next';
import AppText from '../components/AppText';
import { FONTS } from '../assets/fonts/DM_Sans';
const EnterInterviewCode = ({ navigation }) => {
  const { t } = useTranslation();
  const [code, setCode] = useState('');

  // Theme
  const { darkMode } = useTheme();

  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(() => createStyles(theme), [darkMode]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          style={styles.headerIcon}
          onPress={() => navigation.goBack()}
        >
          <ChevronLeftIcon size={22} color={theme.n800} />
        </Pressable>
        <AppText style={styles.headersTitle}>Token</AppText>
      </View>

      <View style={styles.divider} />

      {/* Main Content */}
      <View style={styles.content}>
        {/* Icon */}
        <View style={styles.iconOuter}>
          <View style={styles.iconInner}>
            <ShieldCheckIcon size={70} color={theme.green} />
          </View>
        </View>

        {/* Title */}
        <AppText style={styles.title}>{t('enterInterviewCode')}</AppText>

        <AppText style={styles.subtitle}>
          {t('interviewCodeDescription')}
        </AppText>

        {/* Input */}
        <TextInput
          style={styles.input}
          placeholder={t('interviewCodePlaceholder')}
          placeholderTextColor={theme.n500}
          value={code}
          onChangeText={setCode}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={12}
          // textAlign="center"
          autoFocus={false}
        />

        {/* Contact Recruiter */}
        <View style={styles.contactContainer}>
          <AppText style={styles.contactText}>{t('didntReceiveCode')} </AppText>

          <Pressable>
            <AppText style={styles.contactLink}>
              {t('contactRecruiter')}
            </AppText>
          </Pressable>
        </View>

        {/* Information Box */}
        <View style={styles.infoBox}>
          <InformationCircleIcon
            size={20}
            color={theme.green}
            style={{ marginTop: 1 }}
          />

          <AppText style={styles.infoText}>{t('interviewCodeInfo')}</AppText>
        </View>
      </View>

      {/* Bottom Button */}
      <BottomContainer
        title={t('continue')}
        disabled={code.trim().length < 6}
        onPress={() => navigation.navigate('WelcomePage2')}
      />
    </View>
  );
};

export default EnterInterviewCode;

const createStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.n200,
      paddingTop: 20,
    },

    // Header
    header: {
      // height: 48,
      flexDirection: 'row',
      alignItems: 'center',
      fontFamily: FONTS.bold,
      paddingHorizontal: 16,
      // marginBottom: 8,
      backgroundColor: theme.n300,
      height: 50,
      gap: 20,
    },

    headerIcon: {
      padding: 5,
    },
    headersTitle: {
      fontFamily: FONTS.bold,
      color: theme.n800,
      fontSize: 20,
    },

    divider: {
      height: 2,
      // marginTop: 10,
      backgroundColor: theme.n400,
    },

    // Content
    content: {
      flex: 1,
      alignItems: 'center',
      paddingHorizontal: 20,
      marginTop: 30,
    },

    // Icon
    iconOuter: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: theme.greenLight,
      borderWidth: 1.5,
      borderColor: theme.green,
      borderStyle: 'dashed',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 16,
      marginBottom: 18,
    },

    // iconInner: {
    //   width: 60,
    //   height: 60,
    //   borderRadius: 50,
    //   backgroundColor: theme.white,
    //   alignItems: 'center',
    //   justifyContent: 'center',
    //   elevation: 5,
    // },

    // Text
    title: {
      fontSize: 30,
      // fontWeight: '700',
      color: theme.n800,
      textAlign: 'center',
      fontFamily: FONTS.bold,
      marginTop: 20,
    },

    subtitle: {
      fontSize: 15,
      color: theme.n600,
      textAlign: 'center',
      lineHeight: 21,
      marginTop: 8,
      // maxWidth: 280,
      letterSpacing: 0.7,
    },

    // Input
    input: {
      width: '100%',
      // height: 70,
      backgroundColor: theme.n200,
      borderWidth: 1.5,
      borderColor: theme.green,
      borderRadius: 15,
      marginTop: 25,
      fontSize: 15,
      // fontWeight: '800',
      // letterSpacing: 2.5,
      color: theme.n800,
      marginBottom: 20,

      paddingVertical: 15,
      paddingHorizontal: 17,
    },

    // Contact
    contactContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 20,
    },

    contactText: {
      fontSize: 13,
      color: theme.n600,
      // letterSpacing: 0.7,
    },

    contactLink: {
      fontSize: 13,
      color: theme.n600,
      // fontWeight: '600',
      letterSpacing: 0.7,
    },

    // Information Box
    infoBox: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 20,
      backgroundColor: theme.greenLight,
      borderWidth: 1,
      borderColor: theme.green,
      borderRadius: 9,
      paddingVertical: 15,
      marginTop: 25,
      paddingHorizontal: 20,
      alignSelf: 'center',
      justifyContent: 'center',
      // backgroundColor: C.greenLight,
      backgroundColor: theme.greenDark,
    },

    infoText: {
      flex: 1,
      fontSize: 15,
      color: theme.green,
      lineHeight: 20,
    },
  });
