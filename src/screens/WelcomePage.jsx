import React, { useMemo } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

import Button from '../components/Button';
import { UserIcon } from 'react-native-heroicons/outline';

import { useTheme } from '../context/ThemeContext';
import { Colors, DarkColors } from '../theme/colors';
import { useTranslation } from 'react-i18next';
import AppText from '../components/AppText';
import { FONTS } from '../assets/fonts/DM_Sans';

const WelcomePage = ({ navigation }) => {
  const { t } = useTranslation();
  const { darkMode } = useTheme();

  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(() => createStyles(theme), [darkMode]);

  return (
    <View style={styles.Megacontainer}>
      <View style={styles.container}>
        <View style={styles.logoCircle}>
          <Image
            style={styles.logo}
            source={require('../assets/jobmaLogo.png')}
            resizeMode="contain"
          />
        </View>

        <View style={styles.decorativeCircle} />

        <View style={styles.titleCard}>
          <UserIcon size={30} color={theme.green} strokeWidth={1.5} />

          <AppText style={styles.titleAppText}>
            {t('talentTitle')} {'\n'} {t('analyst')}
          </AppText>
        </View>

        <View>
          <View style={styles.imageWrapper}>
            <View style={styles.Imgcontainer}>
              <Image
                style={styles.img}
                source={require('../assets/girlImg.png')}
              />
            </View>
          </View>

          <AppText style={styles.aiAppText}>{t('hiringData')}</AppText>

          <AppText style={styles.fairnessAppText}>
            {t('lessGutFeeling')}
          </AppText>

          <AppText style={styles.accountabilityAppText}>
            {t('seeingPatterns')}
          </AppText>
        </View>

        {/* <View style={styles.pagination}>
          <View style={styles.activeDot} />
          <View style={styles.inactiveDot} />
        </View> */}

        {/* <View style={styles.welcomeSection}>
          <AppText style={styles.welcomeTitle}>
            {t('welcomeTitle')}{' '}
            <AppText style={styles.jobmaAppText}>{t('jobma')}</AppText>
          </AppText>

          <AppText style={styles.welcomeSubtitle}>
            {t('welcomeSubtitle')}
            <AppText style={styles.boldAppText}>
              {t('easier')} {'\n'}
            </AppText>
            <AppText style={styles.boldAppText}>{t('faster')}</AppText>
          </AppText>
        </View> */}

        <View style={styles.readyForInterviewAppText}>
          <AppText style={styles.heading}>Ready for Your Interview?</AppText>
          <AppText style={styles.para}>
            Complete your video interview with
          </AppText>
          <AppText style={styles.subpara}>ease.</AppText>
        </View>

        <View style={styles.bottomButton}>
          <Button
            onPress={() => navigation.navigate('EnterInterviewCode')}
            title={t('getStarted')}
          />

          {/* <AppText style={styles.inviteAppText}>
            {t('inviteLink')}
            <AppText
              style={styles.inviteLink}
              onPress={() => navigation.navigate('EnterInterviewCode')}
            >
              {t('enterCode') + '→'}
            </AppText>
          </AppText> */}
        </View>

        <View style={styles.decorativeCircle2} />
      </View>
    </View>
  );
};

export default WelcomePage;

const createStyles = theme =>
  StyleSheet.create({
    Megacontainer: {
      position: 'relative',
      // margin: 15,
      flex: 1,
      backgroundColor: theme.n200,
    },
    container: {
      padding: 30,
      position: 'relative',
    },
    logoCircle: {
      width: 50,
      height: 50,
      borderRadius: '50%',
      borderWidth: 3,
      borderColor: theme.green,
      padding: 8,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 35,
      backgroundColor: 'white',
    },

    logo: {
      width: '100%',
      height: '100%',
    },

    decorativeCircle: {
      width: 130,
      height: 130,
      borderRadius: '50%',
      borderWidth: 10,
      padding: 60,
      borderColor: theme.green,
      position: 'absolute',
      top: -35,
      right: -30,
    },

    decorativeCircle2: {
      width: 140,
      height: 140,
      borderRadius: '50%',
      borderWidth: 10,
      padding: 50,
      borderColor: theme.purple,
      position: 'absolute',
      bottom: -90,
      left: -30,
    },

    titleCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      gap: 10,
      backgroundColor: theme.n300,
      borderRadius: 20,
      height: 90,
      width: 270,
      elevation: 5,
      marginTop: 10,
    },

    titleAppText: {
      padding: 15,
      fontSize: 19,
      // fontWeight: '700',
      color: theme.n800,
      fontFamily: FONTS.bold,
    },

    imageWrapper: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 40,
    },

    Imgcontainer: {
      width: 270,
      height: 310,
      // backgroundColor: DarkColors.green,
      backgroundColor: '#003300',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
      zIndex: 5,
      borderRadius: 26,
    },

    img: {
      height: 200,
      width: 200,
      borderRadius: 100,
    },

    aiAppText: {
      backgroundColor: theme.n300,
      color: theme.n800,
      padding: 17,
      borderRadius: 30,
      fontFamily: FONTS.semiBold,
      // fontWeight: '900',
      left: -15,
      top: 60,
      position: 'absolute',
      zIndex: 10,
      elevation: 5,
      lineHeight: 17,
    },

    fairnessAppText: {
      backgroundColor: theme.n300,
      color: theme.n800,
      padding: 14,
      borderRadius: 20,
      fontWeight: '500',
      fontFamily: FONTS.semiBold,
      left: -15,
      bottom: 30,
      position: 'absolute',
      zIndex: 10,
      elevation: 5,
    },

    accountabilityAppText: {
      backgroundColor: theme.n300,
      color: theme.n800,
      padding: 17,
      fontFamily: FONTS.semiBold,
      borderRadius: 20,
      fontWeight: '500',
      right: -15,
      bottom: 130,
      position: 'absolute',
      zIndex: 10,
      elevation: 5,
    },

    // pagination: {
    //   flexDirection: 'row',
    //   alignSelf: 'center',
    //   gap: 10,
    // },

    // activeDot: {
    //   borderWidth: 5,
    //   borderColor: theme.green,
    //   borderRadius: 50,
    //   width: 30,
    //   marginTop: 40,
    //   marginBottom: 10,
    // },

    // inactiveDot: {
    //   borderWidth: 5,
    //   borderColor: theme.n500,
    //   borderRadius: 50,
    //   width: 10,
    //   marginTop: 40,
    //   marginBottom: 10,
    // },

    // welcomeSection: {
    //   position: 'relative',
    //   marginBottom: 20,
    //   alignItems: 'center',
    // },

    // welcomeTitle: {
    //   fontSize: 25,
    //   fontWeight: '450',
    //   color: theme.n800,
    // },

    // jobmaAppText: {
    //   fontWeight: 'bold',
    //   color: theme.green,
    // },

    // welcomeSubtitle: {
    //   fontSize: 20,
    //   fontWeight: '400',
    //   marginTop: 10,
    //   AppTextAlign: 'center',
    //   color: theme.n700,
    // },

    // boldAppText: {
    //   fontWeight: 'bold',
    //   marginTop: 10,
    //   color: theme.n800,
    // },
    readyForInterviewAppText: {
      alignSelf: 'center',
      marginTop: 80,
      alignItems: 'center',
      justifyContent: 'center',
      width: 330,
    },
    heading: {
      color: theme.n900,
      fontSize: 20,
      fontWeight: '700',
    },
    para: {
      fontSize: 15,
      color: theme.n900,
      marginTop: 15,
      fontSize: 18,
      // letterSpacing: 1,
      fontFamily: FONTS.medium,
    },
    subpara: {
      fontSize: 18,
      color: theme.n900,
      // marginTop: 15,
      // letterSpacing: 1,
      AppTextAlign: 'center',
      alignSelf: 'center',
      fontFamily: FONTS.medium,
    },
    bottomButton: {
      // position: 'absolute',
      bottom: -60,
      // left: -10,
    },

    inviteAppText: {
      zIndex: 10,
      AppTextAlign: 'center',
      marginTop: 10,
      color: theme.n700,
      letterSpacing: 0.2,
    },

    inviteLink: {
      color: theme.green,
      fontWeight: '700',
      cursor: 'pointer',
    },
  });
