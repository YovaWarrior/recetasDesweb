import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

export default function ScreenContainer({ children, style, contentStyle }) {
  return (
    <View style={[styles.root, style]}>
      {/* Background decorative blobs */}
      <LinearGradient
        colors={["#1f293733", "#0f172a00"]}
        style={[styles.blob, { top: -60, left: -60 }]} 
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <LinearGradient
        colors={["#10b98129", "#0f172a00"]}
        style={[styles.blob, { bottom: -80, right: -40 }]} 
        start={{ x: 1, y: 1 }}
        end={{ x: 0, y: 0 }}
      />
      <View style={[styles.content, contentStyle]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    flex: 1,
  },
  blob: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 140,
    opacity: 0.7,
  },
});
