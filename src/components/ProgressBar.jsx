import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

const ProgressBar = ({ completion }) => {
  return (
    <View>
      <View style={{ height: 5, backgroundColor: '#E5E7EB', width: '100%' }}>
        <View
          style={{
            width: completion,
            height: 5,
            backgroundColor: '#4CAF7A',
            borderRadius: 50,
          }}
        />
      </View>
    </View>
  );
};

export default ProgressBar;
