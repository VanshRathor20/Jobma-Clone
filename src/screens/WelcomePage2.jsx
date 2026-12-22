import React, { useMemo, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Image } from 'react-native';

import { SunIcon, MoonIcon, CheckIcon } from 'react-native-heroicons/outline';

import Button from '../components/Button';
import LanguageDropdown from '../components/LanguageDropdown';
import ToggleSwitch from '../components/ToggleSwitch';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import { Colors, DarkColors } from '../theme/colors';
import { FONTS } from '../assets/fonts/DM_Sans';

const Welcome2 = ({ navigation }) => {
  const [isTermsAccepted, setIsTermsAccepted] = useState(false);
  const [isEnabled, setIsEnabled] = useState(true);

  const { darkMode, toggleTheme } = useTheme();
  const { t } = useTranslation();

  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(() => createStyles(theme), [darkMode]);

  const handleTermAndConditionCheckMark = () => {};

  return (
    <ScrollView style={styles.megaContainer}>
      {/* Header */}
      <View style={styles.header}>
        {/* logo & jobma text */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/jobmaLogo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.logoText}>{t('jobma')}</Text>
        </View>

        {/* language dropdown */}
        <View style={styles.headerRight}>
          <LanguageDropdown />
        </View>

        <View style={styles.horizontalLine} />

        {/* theme toggle button */}
        <View style={styles.themeContainer}>
          <SunIcon size={19} color={theme.n600} />

          <ToggleSwitch value={darkMode} onValueChange={toggleTheme} />

          <MoonIcon size={17} color={theme.n600} />
        </View>
      </View>

      {/* Banner Image */}
      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          source={require('../assets/interviewBannerImage.jpeg')}
          resizeMode="contain"
        />
      </View>

      {/* Main Content */}
      <View style={styles.container}>
        <View style={styles.companyRow}>
          {/* <View style={styles.companyIcon}>
            <Text style={styles.companyIconText}>S</Text>
          </View> */}

          <Text style={styles.companyText}>
            <Text>{t('jobTitle')}</Text>
          </Text>
        </View>

        {/* Welcome Message */}
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>
            {t('welcomeMessage', { name: 'Simran' })}
          </Text>
          {/* <Text>Simran</Text> */}
        </View>

        {/* Interview Description */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionText}>{t('interviewReady')}</Text>
        </View>
      </View>

      {/* Information Cards */}
      <View style={styles.cardsContainer}>
        {[
          {
            value: '5',
            label: t('questions'),
          },
          {
            value: '10',
            label: t('minutes'),
          },
        ].map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.cardValue}>{item.value}</Text>

            <Text style={styles.cardLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      {/* Floating Chat Icon */}
      {/* <View style={styles.chatButton}>
        <ChatBubbleLeftIcon size={25} color="white" />
      </View> */}

      {/* term & condition */}
      <View style={styles.TC_MegaContainer}>
        <Text
          style={{ color: theme.n800, fontFamily: FONTS.medium, fontSize: 17 }}
        >
          {t('TCHeading')}
        </Text>

        <View style={styles.TC_Container}>
          <View
            style={[
              styles.checkBox,
              isTermsAccepted && { backgroundColor: theme.green },
            ]}
          >
            {isTermsAccepted && (
              // <Text style={{ color: '#ffffff' }}>
              <CheckIcon
                size={17}
                color="white"
                style={{
                  position: 'absolute',
                  // top: 0,
                  // left: 0,
                  fontFamily: FONTS.bold,
                }}
              />
              // </Text>
            )}
          </View>

          <Text style={styles.TC_Text} onPress={() => setIsTermsAccepted(true)}>
            {t('acceptT&C')}
            {/* <Text>{t('heblare')} </Text> */}
            <Text
              style={{
                color: theme.green,
                // textDecorationLine: 'underline',
                textDecorationLineColor: theme.green,
                textDecorationStyle: 'solid',
                // borderBottomWidth: 2,
                // borderBottomColor: theme.green,
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              {t('here')}
            </Text>
          </Text>
        </View>
      </View>

      {/* Fixed Bottom Button Panel */}
      <View style={styles.bottomPanel}>
        <Button
          disabled={!isTermsAccepted}
          title={t('startInterview')}
          onPress={() => navigation.navigate('DeviceSetup')}
        />
      </View>
    </ScrollView>
  );
};
export default Welcome2;

const createStyles = theme =>
  StyleSheet.create({
    megaContainer: {
      flex: 1,
      backgroundColor: theme.n200,
    },

    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      height: 50,
      paddingHorizontal: 20,
      backgroundColor: theme.n300,
      marginTop: 30,
    },

    logoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 9,
    },

    logo: {
      width: 27,
      height: 30,
    },

    logoText: {
      fontSize: 20,
      color: theme.n800,
      letterSpacing: 0.2,
      fontFamily: FONTS.bold,
    },

    headerRight: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      marginRight: -60,
    },

    horizontalLine: {
      borderWidth: 0.6,
      borderColor: theme.n500,
      height: 25,
      marginRight: -60,
    },

    themeContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      margin: -5,
      gap: 5,
    },

    imageContainer: {
      height: 270,
      backgroundColor: theme.n100,
    },

    image: {
      width: '100%',
      height: 270,
    },

    container: {
      marginHorizontal: 18,
      marginTop: 10,
      // padding: 10,
    },

    companyRow: {
      flexDirection: 'row',
      alignItems: 'center',
      height: 15,
      marginTop: 10,
    },

    companyIcon: {
      width: 30,
      height: 30,
      backgroundColor: '#0068E6',
      borderRadius: 7,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 7,
    },

    companyText: {
      fontSize: 16,
      color: Colors.purple,
      fontFamily: FONTS.regular,
      minHeight: 20,
    },

    welcomeContainer: {
      height: 50,
      justifyContent: 'center',
      marginTop: 15,
    },

    welcomeText: {
      fontSize: 28,
      fontFamily: FONTS.medium,
      color: theme.n800,
    },

    descriptionContainer: {
      height: 80,
      justifyContent: 'flex-start',
      marginTop: 5,
    },

    descriptionText: {
      fontFamily: FONTS.regular,
      fontSize: 16,
      color: theme.n900,
      lineHeight: 25,
    },

    cardsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      gap: 8,
      marginHorizontal: 10,
      // marginTop: 5,
      height: 100,
    },

    card: {
      backgroundColor: theme.n300,
      borderRadius: 12,
      height: 100,
      flex: 1,
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 5,
    },

    cardValue: {
      fontFamily: FONTS.regular,
      fontSize: 25,
      color: theme.n800,
      // marginTop: 20,
      marginTop: 15,
    },

    cardLabel: {
      color: theme.n800,
      fontSize: 13,
      textAlign: 'center',
      fontFamily: FONTS.regular,
      marginBottom: 13,
      // margin: 10,
    },

    // chatButton: {
    //   position: 'absolute',
    //   elevation: 5,
    //   bottom: 100,
    //   left: 20,
    //   backgroundColor: theme.green,
    //   height: 60,
    //   width: 60,
    //   borderRadius: 50,
    //   alignItems: 'center',
    //   justifyContent: 'center',
    //   zIndex: 20,
    // },
    TC_MegaContainer: {
      backgroundColor: theme.n300,
      marginHorizontal: 10,
      borderRadius: 15,
      marginTop: 20,
      padding: 13,
    },
    TC_Container: {
      display: 'flex',
      marginTop: 10,
      borderRadius: 12,
      flexDirection: 'row',
      justifyContent: 'space-around',
      position: 'relative',
    },
    checkBox: {
      height: 3,
      width: 3,
      padding: 9,
      backgroundColor: theme.n100,
      // borderWidth: 1.5,
      // borderColor: theme.n600,
      borderRadius: 5,
      marginTop: 2,
    },
    TC_Text: {
      color: theme.n900,
      lineHeight: 20,
      paddingHorizontal: 10,
      fontFamily: FONTS.regular,
      // paddingVertical: 20,
    },

    bottomPanel: {
      position: 'relative',
      bottom: -10,
      left: 0,
      right: 0,
      // backgroundColor: theme.n150,
      paddingHorizontal: 10,
      // paddingTop: 15,
      paddingBottom: 15,
      // height: 120,
      justifyContent: 'center',
    },
  });
