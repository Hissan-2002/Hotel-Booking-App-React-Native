import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';

import { CircleButton } from '@/components/CircleButton';
import { InputField } from '@/components/InputField';
import { PillButton } from '@/components/PillButton';
import { theme } from '@/constants/theme';
import { auth, db } from '@/services/firebase';

export default function SignupRoute() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const insets = useSafeAreaInsets();

  const onSignup = async () => {
    setErrorMsg('');
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setErrorMsg('Please complete all fields.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);
      const result = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await setDoc(doc(db, 'users', result.user.uid), {
        name: name.trim(),
        email: email.trim(),
        profileImageUrl: '',
        createdAt: serverTimestamp(),
      });
      router.replace('/(tabs)');
    } catch (e) {
      setErrorMsg('Sign up failed. Email might already be in use.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 30 }]}>
        <View style={styles.topRow}>
          <CircleButton onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={20} color={theme.textPrimary} />
          </CircleButton>
        </View>

        <Text style={styles.title}>Join MANZIL</Text>
        <Text style={styles.subtitle}>Start your journey with us.</Text>

        {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

        <View style={styles.form}>
          <InputField placeholder="Name" value={name} onChangeText={setName} />
          <InputField placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
          <InputField placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
          <InputField placeholder="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />
        </View>

        <View style={{ marginTop: 28 }}>
          <PillButton label="Continue Sign Up" onPress={onSignup} loading={loading} />
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.bottomText}>Already have an account? </Text>
          <Pressable onPress={() => router.push('/(auth)/login')}><Text style={styles.bottomLink}>Login</Text></Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bgGray },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24, paddingTop: 20, paddingBottom: 30 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { marginTop: 40, fontSize: 28, color: theme.teal, fontWeight: '700' },
  subtitle: { marginTop: 8, color: theme.textSecond },
  errorText: { marginTop: 12, color: '#FF4444', fontSize: 14, fontWeight: '600' },
  form: { marginTop: 24, rowGap: 12 },
  bottomRow: { marginTop: 24, flexDirection: 'row', justifyContent: 'center' },
  bottomText: { color: theme.textSecond },
  bottomLink: { color: theme.teal, fontWeight: '700' },
});
