import React from 'react';
import { Pressable, Image, View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

export default function MealCard({ item, onPress, style }) {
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
      <Image source={{ uri: item.strMealThumb }} style={styles.image} resizeMode="cover" />
      <LinearGradient colors={["#00000000", "#000000AA"]} style={styles.overlay} />
      <View style={styles.footer}>
        <Text numberOfLines={2} style={styles.title}>{item.strMeal}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: 14,
    backgroundColor: colors.card,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ffffff14',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 160,
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '65%',
  },
  footer: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    right: 10,
  },
  title: {
    color: colors.text,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  hover: { transform: [{ scale: 1.01 }] },
  pressed: { transform: [{ scale: 0.98 }] },
});
