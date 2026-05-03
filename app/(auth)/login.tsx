import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { signInWithEmailAndPassword } from 'firebase/auth';

import { CircleButton } from '@/components/CircleButton';
import { InputField } from '@/components/InputField';
import { PillButton } from '@/components/PillButton';
import { theme } from '@/constants/theme';
import { auth } from '@/services/firebase';

export default function LoginRoute() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const insets = useSafeAreaInsets();

  const onLogin = async () => {
    setErrorMsg('');
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace('/(tabs)');
    } catch (e) {
      setErrorMsg('Wrong credentials entered. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 30 }]}>


        <Text style={styles.title}>Welcome to MANZIL</Text>
        <Text style={styles.subtitle}>Log in to continue your journey.</Text>

        {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

        <View style={styles.form}>
          <InputField
            icon={<Ionicons name="mail-outline" size={18} color={theme.textSecond} />}
            placeholder="Your Email Paste Here..."
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          <InputField
            icon={<Ionicons name="lock-closed-outline" size={18} color={theme.textSecond} />}
            placeholder="Your Password Paste Here..."
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <View style={styles.utilityRow}>
          <Pressable style={styles.checkRow} onPress={() => setRemember((p) => !p)}>
            <View style={[styles.checkbox, remember && styles.checkboxOn]}>{remember ? <Ionicons name="checkmark" size={12} color={theme.teal} /> : null}</View>
            <Text style={styles.utilText}>Stay Logged In</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/(auth)/forgot-password')}>
            <Text style={styles.utilText}>Forgot Password?</Text>
          </Pressable>
        </View>

        <View style={{ marginTop: 28 }}>
          <PillButton label="Continue Login" onPress={onLogin} loading={loading} />
        </View>



        <View style={styles.bottomRow}>
          <Text style={styles.bottomText}>Don&apos;t have an account? </Text>
          <Pressable onPress={() => router.push('/(auth)/signup')}><Text style={styles.bottomLink}>Sign Up</Text></Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bgGray },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24, paddingTop: 20, paddingBottom: 30 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { marginTop: 40, fontSize: 32, fontWeight: '700', color: theme.textPrimary },
  subtitle: { marginTop: 8, color: theme.textSecond, fontSize: 14 },
  errorText: { marginTop: 12, color: '#FF4444', fontSize: 14, fontWeight: '600' },
  form: { marginTop: 24, rowGap: 12 },
  utilityRow: { marginTop: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  checkRow: { flexDirection: 'row', alignItems: 'center' },
  checkbox: { width: 18, height: 18, borderWidth: 1, borderColor: theme.teal, borderRadius: 4, backgroundColor: theme.tealLight, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  checkboxOn: { backgroundColor: '#EAF7F9' },
  utilText: { fontSize: 12, color: theme.textSecond },
  or: { marginTop: 20, textAlign: 'center', color: theme.textSecond },
  socialRow: { marginTop: 12, flexDirection: 'row', justifyContent: 'center', columnGap: 16 },
  social: { width: 56, height: 56, borderRadius: 28, backgroundColor: theme.bgWhite, alignItems: 'center', justifyContent: 'center' },
  socialText: { fontSize: 20, fontWeight: '700', color: theme.textPrimary },
  bottomRow: { marginTop: 24, flexDirection: 'row', justifyContent: 'center' },
  bottomText: { color: theme.textSecond, fontSize: 13 },
  bottomLink: { color: theme.teal, fontWeight: '600', fontSize: 13 },
});
