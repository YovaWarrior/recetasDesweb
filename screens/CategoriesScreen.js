import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import { API, fetchJSON } from '../services/api';
import CategoryCard from '../components/CategoryCard';
import { colors } from '../theme/colors';

export default function CategoriesScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try {
      setError(null);
      setLoading(true);
      const json = await fetchJSON(API.categories);
      const list = json.categories ?? [];
      console.log('Categories fetched:', list.length);
      setData(list);
    } catch (e) {
      setError(e.message ?? 'Error cargando categorías');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, []);

  const renderItem = ({ item, index }) => (
    <View style={{ flex: 1, minWidth: 0, marginBottom: 12, marginRight: index % 2 === 0 ? 12 : 0 }}>
      <CategoryCard
        item={item}
        style={{ width: '100%' }}
        onPress={() => navigation.navigate('Meals', { category: item.strCategory })}
      />
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}> 
        <ActivityIndicator color={colors.tint} size="large" />
        <Text style={styles.hint}>Cargando categorías...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Ocurrió un error: {error}</Text>
        <Text style={styles.hint}>Desliza hacia abajo para reintentar</Text>
      </View>
    );
  }

  if (!loading && data.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.hint}>No hay categorías para mostrar.</Text>
      </View>
    );
  }

  return (
    <ScreenContainer>
      <FlatList
        data={data}
        keyExtractor={(item) => item.idCategory}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        ListHeaderComponent={() => (
          <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 }}>
            <Text style={styles.sectionTitle}>Explora por categoría</Text>
            <Text style={styles.sectionSubtitle}>Elige una categoría para ver sus recetas</Text>
          </View>
        )}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.tint} />} 
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
    gap: 10,
  },
  error: {
    color: '#fda4af',
    fontWeight: '600',
  },
  hint: {
    color: colors.subtext,
  },
  sectionTitle: {
    color: '#0f172a',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.3,
    marginBottom: 2,
  },
  sectionSubtitle: {
    color: '#1f2937',
    fontSize: 13,
  },
});
