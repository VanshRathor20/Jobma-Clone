import React from 'react';
import { Text } from 'react-native';
import { FONTS } from '../assets/fonts/DM_Sans';

const AppText = ({
  children,
  weight = 'regular',
  style,
  fontFamily = FONTS.regular,
  ...props
}) => {
  return (
    <Text
      {...props}
      style={[
        {
          fontFamily: fontFamily,
          fontSize: 14,
          color: '#222',
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
};

export default AppText;
