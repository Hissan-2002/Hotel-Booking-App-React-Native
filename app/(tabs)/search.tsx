import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HotelCard } from '@/components/HotelCard';
import { theme } from '@/constants/theme';
import { useHotels } from '@/hooks/useHotels';

export default function SearchTab() {
  const [query, setQuery] = useState('');
  const { hotels } = useHotels(query.trim() ? { searchText: query.trim(), orderByField: 'name', orderDirection: 'asc', limitCount: 20 } : { orderByField: 'rating', orderDirection: 'desc', limitCount: 20 });
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View style={[styles.searchWrap, { marginTop: insets.top + 20 }]}>
        <TextInput style={{ flex: 1, outlineStyle: 'none' } as any} value={query} onChangeText={setQuery} placeholder="Search by hotel or city name..." placeholderTextColor={theme.textHint} />
        <Ionicons name="search-outline" size={18} color={theme.textSecond} />
      </View>

      <FlatList
        data={hotels}
        keyExtractor={(i) => i.id}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 100 }]}
        ListEmptyComponent={<View style={styles.empty}><Ionicons name="search-outline" size={48} color="#ddd" /><Text style={styles.emptyText}>No hotels found</Text></View>}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        renderItem={({ item }) => <HotelCard hotel={item} onPress={() => router.push(`/hotel/${item.id}`)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bgWhite },
  searchWrap: { margin: 20, height: 52, borderRadius: 30, borderWidth: 1, borderColor: '#ececec', paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center' },
  list: { paddingHorizontal: 20, paddingBottom: 100 },
  empty: { alignItems: 'center', marginTop: 50 },
  emptyText: { marginTop: 10, color: theme.textSecond },
});
