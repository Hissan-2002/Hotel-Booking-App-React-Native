import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View, BackHandler } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useEffect, useCallback } from 'react';

import { PillButton } from '@/components/PillButton';
import { theme } from '@/constants/theme';

export default function BookingConfirmationRoute() {
  const { hotelName } = useLocalSearchParams<{ hotelName: string }>();
  const scale = useSharedValue(0.7);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withTiming(1, { duration: 450 });
    opacity.value = withTiming(1, { duration: 450 });
    
    // Disable hardware back button
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => backHandler.remove();
  }, [scale, opacity]);

  const iconStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }], opacity: opacity.value }));

  const handleViewBookings = () => {
    router.dismissAll();
    setTimeout(() => router.push('/booking/my-bookings'), 50);
  };

  const handleBackToHome = () => {
    router.dismissAll();
    setTimeout(() => router.replace('/(tabs)'), 50);
  };

  return (
    <View style={styles.container}>
      <Animated.View style={iconStyle}><Ionicons name="checkmark-circle" size={120} color={theme.teal} /></Animated.View>
      <Text style={styles.title}>Booking Confirmed!</Text>
      <Text style={styles.subtitle}>Your stay at {decodeURIComponent(hotelName ?? 'the hotel')} has been booked successfully. Enjoy your peaceful stay!</Text>
      <View style={{ width: '100%', marginTop: 24 }}><PillButton label="View My Bookings" onPress={handleViewBookings} /></View>
      <View style={{ width: '100%', marginTop: 12 }}>
        <PillButton label="Back to Home" onPress={handleBackToHome} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bgWhite, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  title: { marginTop: 18, fontSize: 24, fontWeight: '700', color: theme.textPrimary },
  subtitle: { marginTop: 10, fontSize: 14, color: theme.textSecond, textAlign: 'center', lineHeight: 20 },
});
