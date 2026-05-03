import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { theme } from '@/constants/theme';
import { PillButton } from '@/components/PillButton';

const slides = [
  { title: 'Welcome to MANZIL', subtitle: 'Enjoy A Peaceful Stay That Fits Your Lifestyle' },
  { title: 'Book With Ease', subtitle: 'Browse boutique hotels and reserve in seconds' },
  { title: 'Best Deals Worldwide', subtitle: "Find exclusive rates at destinations you'll love" },
];

export default function OnboardingRoute() {
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList>(null);
  const { width, height } = useWindowDimensions();

  const complete = async () => {
    await AsyncStorage.setItem('onboardingComplete', 'true');
    router.replace('/(auth)/login');
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}> 
            <View style={[styles.top, { height: height * 0.52 }]} />
            <View style={styles.sheet}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.dotRow}>
          {slides.map((_, i) => (
            <View key={`${i}`} style={[styles.dot, i === index ? styles.dotActive : styles.dotInactive]} />
          ))}
        </View>
        <PillButton label="Get Started" onPress={complete} />
        <Pressable onPress={complete} style={{ marginTop: 10 }}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bgWhite },
  slide: { flex: 1 },
  top: { backgroundColor: theme.teal },
  sheet: {
    flex: 1,
    backgroundColor: theme.bgWhite,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -28,
    padding: 24,
  },
  title: { fontSize: 28, fontWeight: '700', color: theme.textPrimary },
  subtitle: { marginTop: 10, fontSize: 14, lineHeight: 20, color: theme.textSecond },
  footer: { paddingHorizontal: 20, paddingBottom: 20, backgroundColor: theme.bgWhite },
  dotRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 16 },
  dot: { width: 8, height: 8, borderRadius: 4, marginHorizontal: 4 },
  dotActive: { backgroundColor: theme.teal },
  dotInactive: { backgroundColor: '#ddd' },
  skip: { textAlign: 'center', color: theme.textSecond },
});
