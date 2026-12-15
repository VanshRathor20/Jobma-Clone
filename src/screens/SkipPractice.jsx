import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Linking,
  StatusBar,
} from 'react-native';
import { FONTS } from '../assets/fonts/DM_Sans';
import { useTranslation } from 'react-i18next';

const SkipPractice = () => {
  const { t } = useTranslation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}> {t('skipPractice.header')}</Text>
      </View>
      <View style={styles.horizontalLine}></View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.subtitle}> {t('skipPractice.subtitle')}</Text>

          <Text style={styles.title}> {t('skipPractice.title')}</Text>

          <Text style={styles.intro}>{t('skipPractice.intro')}</Text>

          {/* Interview Monitoring */}
          <Text style={styles.sectionTitle}>
            {t('skipPractice.monitoringTitle')}
          </Text>

          <Text style={styles.description}>
            {t('skipPractice.monitoringDescription')}
          </Text>

          {/* Camera & Microphone */}
          <Text style={styles.sectionTitle}>
            {' '}
            {t('skipPractice.cameraTitle')}
          </Text>

          <Text style={styles.description}>
            {t('skipPractice.cameraDescription')}
          </Text>

          <Text style={styles.description}>
            {t('skipPractice.cameraReminder')}
          </Text>

          {/* Timed Questions */}
          <Text style={styles.sectionTitle}>
            {t('skipPractice.timedTitle')}
          </Text>

          <Text style={styles.description}>
            {t('skipPractice.timedDescription')}
          </Text>

          <Text style={styles.description}>
            {t('skipPractice.timedSubmission')}
          </Text>

          {/* Need Help */}
          <Text style={styles.sectionTitle}>{t('skipPractice.helpTitle')}</Text>

          <Text style={styles.description}>
            {t('skipPractice.helpDescription')}
          </Text>

          <TouchableOpacity
            onPress={() => Linking.openURL('mailto:support@jobma.com')}
          >
            <Text style={styles.email}>support@jobma.com</Text>
          </TouchableOpacity>

          <Text style={styles.description}>{t('skipPractice.liveChat')}</Text>
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.startButton} activeOpacity={0.8}>
          <Text style={styles.buttonText}>{t('skipPractice.startButton')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
    marginTop: 30,
  },

  header: {
    height: 55,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 17,
    // fontWeight: '600',
    color: '#333333',
    fontFamily: FONTS.bold,
  },
  horizontalLine: {
    borderWidth: 0.7,
    borderColor: '#EEEEEE',
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    // paddingHorizontal: 15,
    // paddingTop: 15,
    // paddingBottom: 20,
    padding: 18,
    paddingBottom: 80,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    // paddingHorizontal: 19,
    // paddingVertical: 19,
    minHeight: 815,
    padding: 20,
  },

  subtitle: {
    fontSize: 13,
    color: '#777777',
    fontWeight: '500',
    marginBottom: 10,
    fontFamily: FONTS.medium,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: FONTS.bold,
    color: '#222222',
    marginBottom: 23,
  },

  intro: {
    fontSize: 18,
    lineHeight: 21,
    color: '#111111',
    marginBottom: 26,
    fontFamily: FONTS.medium,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 23,
    fontFamily: FONTS.bold,
  },

  description: {
    fontSize: 20,
    lineHeight: 20,
    color: '#111111',
    marginBottom: 26,
    fontFamily: FONTS.medium,
  },

  email: {
    fontSize: 18,
    color: '#9144A5',
    textDecorationLine: 'underline',
    marginBottom: 22,
    fontFamily: FONTS.medium,
  },

  footer: {
    backgroundColor: '#F8F8F8',
    paddingHorizontal: 20,
    // paddingTop: 10,
    paddingBottom: 10,
  },

  startButton: {
    height: 55,
    backgroundColor: '#4CAF7D',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    fontSize: 17,
    color: '#FFFFFF',
    fontWeight: '500',
    fontFamily: FONTS.regular,
  },
});

export default SkipPractice;
