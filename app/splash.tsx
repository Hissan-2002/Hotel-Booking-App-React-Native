import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { theme } from '@/constants/theme';
import { useAuthContext } from '@/context/AuthContext';

export default function SplashRoute() {
  const opacity = useSharedValue(0);
  const { user, loading } = useAuthContext();

  const titleStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 1000 });

    const timer = setTimeout(async () => {
      if (!loading && user) {
        router.replace('/(tabs)');
        return;
      }

      const onboarding = await AsyncStorage.getItem('onboardingComplete');
      if (onboarding) {
        router.replace('/(auth)/login');
      } else {
        router.replace('/onboarding');
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [loading, user, opacity]);

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.title, titleStyle]}>MANZIL</Animated.Text>
      <View style={styles.bottomBar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: theme.bgWhite,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: 2,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 20,
    width: 80,
    height: 5,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
});
