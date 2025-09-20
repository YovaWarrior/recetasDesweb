import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

export default function Header({ title, canGoBack = false, onBack }) {
  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={["#111827", "#0b1224"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.topRow}>
          <View style={styles.brandRow}>
            <Text style={styles.logo}>🍽️</Text>
            <Text style={styles.brand}>Sazón</Text>
          </View>
          {canGoBack ? (
            <Pressable onPress={onBack} style={styles.backBtn} android_ripple={{ color: '#00000022' }}>
              <Text style={styles.backTxt}>‹</Text>
            </Pressable>
          ) : <View style={{ width: 36 }} />}
        </View>
        <Text style={styles.title}>{title}</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { backgroundColor: colors.card },
  gradient: {
    paddingTop: 12,
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ffffff16',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  logo: { fontSize: 18 },
  brand: { color: colors.text, fontWeight: '900', letterSpacing: 0.6 },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#ffffff0d',
  },
  backTxt: { color: colors.text, fontSize: 24, marginTop: -2 },
  title: {
    color: colors.subtext,
    fontWeight: '600',
    fontSize: 13,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
});
