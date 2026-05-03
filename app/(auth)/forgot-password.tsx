import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { sendPasswordResetEmail } from 'firebase/auth';

import { InputField } from '@/components/InputField';
import { PillButton } from '@/components/PillButton';
import { theme } from '@/constants/theme';
import { auth } from '@/services/firebase';

export default function ForgotPasswordRoute() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const onReset = async () => {
    if (!email.trim()) {
      Alert.alert('Missing Email', 'Please enter your email address.');
      return;
    }

    try {
      setLoading(true);
      await sendPasswordResetEmail(auth, email.trim());
      Alert.alert('Success', 'Reset link sent to your email.');
      router.back();
    } catch (e) {
      Alert.alert('Failed', e instanceof Error ? e.message : 'Unable to send reset link.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.back} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={20} color={theme.textPrimary} />
      </Pressable>
      <Text style={styles.title}>Forgot Password</Text>
      <Text style={styles.subtitle}>Enter your email to receive a reset link.</Text>
      <View style={{ marginTop: 20, rowGap: 14 }}>
        <InputField placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        <PillButton label="Send Reset Link" onPress={onReset} loading={loading} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bgGray, padding: 24 },
  back: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.bgWhite, alignItems: 'center', justifyContent: 'center' },
  title: { marginTop: 24, fontSize: 24, color: theme.textPrimary, fontWeight: '700' },
  subtitle: { marginTop: 8, color: theme.textSecond },
});
