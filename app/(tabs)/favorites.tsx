import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { Pressable, StyleSheet, Text, View, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HotelCard } from '@/components/HotelCard';
import { theme } from '@/constants/theme';
import { useAuthContext } from '@/context/AuthContext';
import { useFavorites } from '@/hooks/useFavorites';

export default function FavoritesTab() {
  const { user } = useAuthContext();
  const { favorites, toggleFavorite } = useFavorites(user?.uid);
  const insets = useSafeAreaInsets();

  if (!favorites.length) {
    return <View style={styles.empty}><Ionicons name="heart-outline" size={80} color="#ddd" /><Text style={styles.emptyText}>No favorites yet</Text></View>;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingTop: insets.top + 20, paddingBottom: insets.bottom + 100 }}>
      {favorites.map((item) => (
        <View key={item.id} style={{ marginBottom: 12 }}>
          <Swipeable renderRightActions={() => <Pressable style={styles.delete} onPress={() => toggleFavorite(item)}><Ionicons name="trash-outline" size={20} color={theme.bgWhite} /></Pressable>}>
            <HotelCard hotel={item} onPress={() => router.push(`/hotel/${item.id}`)} />
          </Swipeable>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bgWhite, padding: 20 },
  delete: { width: 70, borderRadius: 16, backgroundColor: '#FF4444', alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.bgWhite },
  emptyText: { marginTop: 12, color: theme.textSecond },
});
