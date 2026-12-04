import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  Pressable,
  Modal,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { GlobeAltIcon, ChevronDownIcon } from 'react-native-heroicons/outline';
import AsyncStorage from '@react-native-async-storage/async-storage';

import i18n from '../../i18n';
import { useTheme } from '../context/ThemeContext';
import { Colors, DarkColors } from '../theme/colors';
import { FONTS } from '../assets/fonts/DM_Sans';

const languages = [
  { label: 'English', value: 'en' },
  { label: 'हिंदी', value: 'hi' },
  { label: 'Español', value: 'es' },
  { label: 'Français', value: 'fr' },
];

export default function LanguageDropdown() {
  const { darkMode, toggleTheme } = useTheme();
  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(() => createStyles(theme), [darkMode]);

  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem('LANG');

        if (savedLanguage) {
          await i18n.changeLanguage(savedLanguage);
          setSelectedLanguage(savedLanguage);
        }
      } catch (error) {
        console.log('Error loading language:', error);
      }
    };

    loadLanguage();
  }, []);

  const changeLanguage = async language => {
    try {
      await i18n.changeLanguage(language);
      await AsyncStorage.setItem('LANG', language);

      setSelectedLanguage(language);
      setVisible(false);
    } catch (error) {
      console.log('Error changing language:', error);
    }
  };

  const selectedLabel =
    languages.find(item => item.value === selectedLanguage)?.label || 'English';

  return (
    <>
      {/* Language Button */}
      <Pressable onPress={() => setVisible(true)} style={styles.languageButton}>
        <GlobeAltIcon
          size={15}
          color={styles.iconColor.color}
          strokeWidth={1.7}
        />

        <Text style={styles.languageText}>{selectedLabel}</Text>

        <ChevronDownIcon
          size={12}
          color={styles.chevronColor.color}
          strokeWidth={2}
        />
      </Pressable>

      {/* Language Modal */}
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setVisible(false)}
        >
          <View
            onStartShouldSetResponder={() => true}
            style={styles.dropdownContainer}
          >
            {languages.map(language => {
              const isSelected = selectedLanguage === language.value;

              return (
                <TouchableOpacity
                  key={language.value}
                  activeOpacity={0.7}
                  onPress={() => changeLanguage(language.value)}
                  style={[
                    styles.languageOption,
                    isSelected && styles.selectedOption,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      isSelected && styles.selectedOptionText,
                    ]}
                  >
                    {language.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const createStyles = theme =>
  StyleSheet.create({
    languageButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingHorizontal: 8,
      paddingVertical: 5,
      borderRadius: 30,
      borderWidth: 1,
      borderColor: theme.n200,

      backgroundColor: theme.n200,
    },

    languageText: {
      // color: darkMode ? '#F9FAFB' : '#111827',
      color: theme.n800,
      fontSize: 14,
      fontFamily: FONTS.regular,
    },

    iconColor: {
      color: theme.n800,
      // color: darkMode ? '#F9FAFB' : '#374151',
    },

    chevronColor: {
      // color: darkMode ? '#9CA3AF' : '#6B7280',
      color: theme.n800,
    },

    // modalOverlay: {
    //   flex: 1,
    //   backgroundColor: theme.n800,
    //   // backgroundColor: 'rgba(17, 24, 39, 0.20)',
    // },

    dropdownContainer: {
      position: 'absolute',
      top: 70,
      right: 120,
      minWidth: 170,
      // backgroundColor: 'red',
      backgroundColor: theme.n200,
      // backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
      borderRadius: 14,
      paddingVertical: 6,
      elevation: 8,
      shadowColor: '#000',
      // shadowOffset: {
      //   width: 0,
      //   height: 4,
      // },
      shadowOpacity: 0.12,
      shadowRadius: 10,
    },

    languageOption: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 12,
      // backgroundColor: theme.n800,
    },

    selectedOption: {
      color: theme.n800,
      // backgroundColor: darkMode ? '#374151' : '#F3F4F6',
    },

    optionText: {
      // color: darkMode ? '#D1D5DB' : '#4B5563',
      color: theme.n800,
      fontSize: 14,
      fontWeight: '400',
    },

    selectedOptionText: {
      color: theme.n800,
      // color: darkMode ? '#FFFFFF' : '#111827',
      fontWeight: '600',
    },
  });
