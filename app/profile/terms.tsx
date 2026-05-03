import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';

import { theme } from '@/constants/theme';

export default function TermsRoute() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Terms & Conditions</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.lastUpdated}>Last Updated: May 2026</Text>
        
        <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
        <Text style={styles.paragraph}>By accessing and using the MANZIL Hotel Booking application, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.</Text>

        <Text style={styles.sectionTitle}>2. Booking and Payments</Text>
        <Text style={styles.paragraph}>All bookings are subject to availability. Prices may fluctuate based on demand and seasonality. By selecting "Cash on Arrival", you agree to fulfill the payment in local currency (PKR) at the time of check-in.</Text>

        <Text style={styles.sectionTitle}>3. Cancellations</Text>
        <Text style={styles.paragraph}>Cancellations must be made at least 24 hours prior to the check-in date. Failure to cancel within this timeframe may result in a penalty equivalent to the first night's stay for credit card bookings, or suspension of the account for cash bookings.</Text>

        <Text style={styles.sectionTitle}>4. User Responsibilities</Text>
        <Text style={styles.paragraph}>You agree to provide accurate and complete information during the booking process. Any damages caused to the hotel property during your stay will be your direct responsibility and will be billed accordingly by the hotel management.</Text>

        <Text style={styles.sectionTitle}>5. Privacy</Text>
        <Text style={styles.paragraph}>Your privacy is very important to us. We collect your email, name, and phone number solely for the purpose of managing your reservations and enhancing your experience. We do not sell your data to third parties.</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bgWhite },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ececec'
  },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: theme.textPrimary },
  content: { padding: 20, paddingBottom: 60 },
  lastUpdated: { fontSize: 14, color: theme.textHint, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: theme.textPrimary, marginBottom: 8, marginTop: 16 },
  paragraph: { fontSize: 15, color: theme.textSecond, lineHeight: 24, marginBottom: 12 },
});
