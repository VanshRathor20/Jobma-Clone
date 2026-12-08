import React, { createContext, useCallback, useState } from 'react';
import { useSound } from 'react-native-nitro-sound';

const SpeakerContextProvider = createContext(null);

const SpeakerContext = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [playbackError, setPlaybackError] = useState('');

  const { state, startPlayer, pausePlayer, resumePlayer, stopPlayer } =
    useSound({
      subscriptionDuration: 0.05,

      onPlaybackEnd: () => {
        setIsPaused(false);
        setIsLoading(false);
      },
    });

  const togglePlayback = useCallback(
    async (audioPath, onPlaybackStart) => {
      try {
        setPlaybackError('');
        setIsLoading(true);

        if (state.isPlaying) {
          await pausePlayer();
          setIsPaused(true);
        } else if (isPaused) {
          await resumePlayer();
          setIsPaused(false);
        } else if (audioPath) {
          await startPlayer(audioPath);
          onPlaybackStart?.();
          setIsPaused(false);
        } else {
          throw new Error('An audio path is required to start playback.');
        }
      } catch (error) {
        console.error('Speaker test playback error:', error);
        setPlaybackError('Unable to play the test audio. Please try again.');
      } finally {
        setIsLoading(false);
      }
    },
    [isPaused, pausePlayer, resumePlayer, startPlayer, state.isPlaying],
  );

  const pausePlayback = useCallback(async () => {
    if (!state.isPlaying) return;

    try {
      setPlaybackError('');
      await pausePlayer();
      setIsPaused(true);
    } catch (error) {
      console.error('Speaker test pause error:', error);
      setPlaybackError('Unable to pause the test audio. Please try again.');
    }
  }, [pausePlayer, state.isPlaying]);

  const stopPlayback = useCallback(async () => {
    try {
      await stopPlayer();
      setIsPaused(false);
    } catch (error) {
      console.error('Speaker test stop error:', error);
      setPlaybackError('Unable to stop the test audio. Please try again.');
    }
  }, [stopPlayer]);

  return (
    <SpeakerContextProvider.Provider
      value={{
        isPlaying: state.isPlaying,
        isPaused,
        isLoading,
        playbackError,
        togglePlayback,
        pausePlayback,
        stopPlayback,
      }}
    >
      {children}
    </SpeakerContextProvider.Provider>
  );
};

export { SpeakerContextProvider };
export default SpeakerContext;
