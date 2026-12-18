import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { useTheme } from '../../context/ThemeContext';
import { Colors, DarkColors } from '../../theme/colors';
import { useTranslation } from 'react-i18next';
import { VideoCameraIcon } from 'react-native-heroicons/outline';
import { FONTS } from '../../assets/fonts/DM_Sans';

const SelectedTabHeader = ({ icon, tab1, tab2 }) => {
  const [selectedTab, setSelectedTab] = useState('question');

  const { darkMode } = useTheme();
  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(
    () => createStyles(theme, darkMode),
    [theme, darkMode],
  );

  const { t } = useTranslation();

  return (
    <View>
      <View style={styles.tabsContainer}>
        <View style={styles.videoIconBox}>
          {icon}
          {/* <VideoCameraIcon size={17} color={theme.green} /> */}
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
            {/* {t('videoQuestion')} */}
            {tab1}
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
            {tab2}
            {/* {t('videoResponse')} */}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SelectedTabHeader;

const createStyles = (theme, darkMode) =>
  StyleSheet.create({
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
  });
