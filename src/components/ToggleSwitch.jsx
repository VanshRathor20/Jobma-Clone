import React, { useEffect, useRef } from 'react';
import { View, Pressable, Animated, StyleSheet } from 'react-native';

const ToggleSwitch = ({ value, onValueChange }) => {
  const translateX = useRef(new Animated.Value(value ? 400 : 0)).current;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: value ? 14.5 : 0,
      duration: 100,
      useNativeDriver: true,
    }).start();
  }, [value]);

  const toggleSwitch = () => {
    onValueChange(!value);
  };

  return (
    <Pressable
      onPress={toggleSwitch}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      style={[
        styles.track,
        {
          backgroundColor: value ? '#5815A6' : '#9fa0ff',
        },
      ]}
    >
      <Animated.View
        style={[
          styles.thumb,
          {
            transform: [{ translateX }],
          },
        ]}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  track: {
    width: 38,
    height: 20,
    borderRadius: 50,
    justifyContent: 'center',
    paddingHorizontal: 5,
  },

  thumb: {
    width: 15,
    height: 15,
    borderRadius: 25,
    backgroundColor: '#B58AFF',
  },
});

export default ToggleSwitch;
