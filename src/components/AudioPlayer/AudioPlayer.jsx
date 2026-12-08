import React, { useContext, useEffect } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';

import { PauseIcon, PlayIcon } from 'react-native-heroicons/solid';
import styles from './AudioPlayer.styles';
import { SpeakerContextProvider } from '../../context/SpeakerContext';

const AudioPlayer = ({ audioPath, theme, onPlaybackStart }) => {
  const {
    isPlaying,
    isPaused,
    isLoading,
    playbackError,
    togglePlayback,
    stopPlayback,
  } = useContext(SpeakerContextProvider);

  const handlePlaybackToggle = () => {
    togglePlayback(audioPath, onPlaybackStart);
  };

  useEffect(() => {
    return () => {
      stopPlayback();
    };
  }, [stopPlayback]);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        accessibilityRole="button"
        style={[
          styles.button,
          {
            backgroundColor: theme.n300,
            borderColor: theme.n500,
          },
        ]}
        onPress={handlePlaybackToggle}
        disabled={!audioPath || isLoading}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color={theme.n800} />
        ) : (
          <View style={styles.buttonContent}>
            {isPlaying ? (
              <PauseIcon size={20} color={theme.n800} />
            ) : (
              <PlayIcon size={20} color={theme.n800} />
            )}
            <Text style={[styles.buttonText, { color: theme.n800 }]}>
              {isPlaying
                ? 'Pause Test Audio'
                : isPaused
                ? 'Resume Test Audio'
                : 'Play Test Audio'}
            </Text>
          </View>
        )}
      </TouchableOpacity>
      {playbackError ? (
        <Text style={[styles.errorText, { color: theme.danger }]}>
          {playbackError}
        </Text>
      ) : null}
    </View>
  );
};

export default AudioPlayer;
