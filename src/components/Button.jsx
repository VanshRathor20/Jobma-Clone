import React from 'react';
import { View, Pressable } from 'react-native';
import AppText from './AppText';
import { FONTS } from '../assets/fonts/DM_Sans';
const Button = ({
  onPress,
  title,
  disabled = false,
  buttonStyle,
  textStyle,
}) => {
  return (
    <View>
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={[
          {
            backgroundColor: disabled ? '#E8F7EF' : '#47B072',
            borderRadius: 17,
            elevation: disabled ? 0 : 5,
            paddingVertical: 17,
            width: '100%',
            zIndex: 10,
            opacity: disabled ? 0.7 : 1,
          },
          buttonStyle,
        ]}
      >
        <AppText
          style={[
            {
              fontSize: 18,
              color: 'white',
              textAlign: 'center',
              fontFamily: FONTS.medium,
            },
            textStyle,
          ]}
        >
          {title}
        </AppText>
      </Pressable>
    </View>
  );
};

export default Button;
