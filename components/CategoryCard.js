import React from 'react';
import { Pressable, Image, View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

export default function CategoryCard({ item, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed, hovered }) => [
        styles.card,
        hovered && styles.hover,
        pressed && styles.pressed,
        style,
      ]}
      android_ripple={{ color: '#00000022' }}
    >
      <Image source={{ uri: item.strCategoryThumb }} style={styles.image} resizeMode="cover" />
      <LinearGradient colors={["#00000000", "#000000AA"]} style={styles.overlay} />
      <View style={styles.labelWrap}>
        <Text style={styles.label}>{item.strCategory}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: 16,
    backgroundColor: colors.card,
    height: 160,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ffffff14',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  hover: { transform: [{ scale: 1.01 }] },
  pressed: { transform: [{ scale: 0.98 }] },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '65%',
  },
  labelWrap: {
    position: 'absolute',
    left: 12,
    bottom: 12,
    right: 12,
  },
  label: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
});
