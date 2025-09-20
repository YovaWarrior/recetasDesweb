import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet } from 'react-native';
import CategoriesScreen from './screens/CategoriesScreen';
import MealsScreen from './screens/MealsScreen';
import Header from './components/Header';
import { colors } from './theme/colors';

const Stack = createNativeStackNavigator();

const AppTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.bg,
    card: colors.card,
    text: colors.text,
    border: colors.border,
    primary: colors.primary,
  },
};

export default function App() {
  return (
    <NavigationContainer theme={AppTheme}>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          header: ({ options, route, navigation, back }) => (
            <Header
              title={options.title ?? route.name}
              canGoBack={!!back}
              onBack={navigation.goBack}
            />
          ),
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        <Stack.Screen name="Categories" component={CategoriesScreen} options={{ title: 'Categorías' }} />
        <Stack.Screen
          name="Meals"
          component={MealsScreen}
          options={({ route }) => ({ title: route.params?.category ?? 'Recetas' })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  // Reservado para estilos globales si se requieren
});
