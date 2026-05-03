import { router, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { CircleButton } from '@/components/CircleButton';
import { HotelCard } from '@/components/HotelCard';
import { theme } from '@/constants/theme';
import { useHotels } from '@/hooks/useHotels';
import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';

export default function HotelListRoute() {
  const { type, city } = useLocalSearchParams<{ type?: string; city?: string }>();

  const cfg = useMemo(() => {
    if (type === 'popular') return { popular: true, city, orderByField: 'rating' as const, orderDirection: 'desc' as const, limitCount: 50 };
    return { city, orderByField: 'rating' as const, orderDirection: 'desc' as const, limitCount: 50 };
  }, [type, city]);

  const { hotels } = useHotels(cfg);
  
  let title = 'All Hotels';
  if (type === 'popular') {
    title = city ? `Popular in ${city}` : 'Popular Hotels';
  } else if (city) {
    title = `Hotels in ${city}`;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <CircleButton onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color={theme.textPrimary} />
        </CircleButton>
        <Text style={styles.title}>{title}</Text>
        <View style={{ width: 40 }} />
      </View>
      
      <FlatList 
        data={hotels} 
        keyExtractor={(i) => i.id} 
        contentContainerStyle={{ padding: 20 }} 
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />} 
        renderItem={({ item }) => <HotelCard hotel={item} onPress={() => router.push(`/hotel/${item.id}`)} />} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bgWhite },
  header: { paddingHorizontal: 20, paddingTop: 50, paddingBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 18, color: theme.textPrimary, fontWeight: '700' },
});
