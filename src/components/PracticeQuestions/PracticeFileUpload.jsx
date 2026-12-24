import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ArrowUpTrayIcon } from 'react-native-heroicons/outline';
import { FONTS } from '../../assets/fonts/DM_Sans';
import { Colors, DarkColors } from '../../theme/colors';
import { useTheme } from '../../context/ThemeContext';
import { useTranslation } from 'react-i18next';
import { pick } from '@react-native-documents/picker';

const FileUpload = ({}) => {
  const { t } = useTranslation();

  const { darkMode } = useTheme();
  const theme = darkMode ? DarkColors : Colors;

  const styles = useMemo(() => createStyle(theme, darkMode), [theme, darkMode]);
  return (
    <TouchableOpacity
      onPress={async () => {
        try {
          const [result] = await pick({
            mode: 'open',
          });
          console.log(result);
        } catch (err) {
          console.log(err);
        }
      }}
      activeOpacity={0.7}
      style={[
        styles.answerInput,
        {
          borderColor: theme.n300,
          backgroundColor: darkMode ? theme.n300 : '#FFFFFF',
        },
      ]}
    >
      <View style={styles.uploadIconContainer}>
        <ArrowUpTrayIcon size={22} color={theme.n900} />
      </View>

      <Text style={[styles.uploadText, { color: theme.n800 }]}>
        {t('tap_to_upload')}
      </Text>
    </TouchableOpacity>
  );
};

const createStyle = (theme, darkMode) =>
  StyleSheet.create({
    answerInput: {
      minHeight: 230,
      borderWidth: 1,
      borderRadius: 14,
      padding: 15,
      display: 'flex',
      borderStyle: 'dashed',
      alignItems: 'center',
      justifyContent: 'center',
    },

    uploadIconContainer: {
      width: 78,
      height: 78,
      borderRadius: 25,
      backgroundColor: theme.n400,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 22,
    },

    uploadText: {
      fontSize: 16,
      fontFamily: FONTS.bold,
      textAlign: 'center',
    },
  });

export default FileUpload;
