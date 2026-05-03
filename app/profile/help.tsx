import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';

import { theme } from '@/constants/theme';

export default function HelpSupportRoute() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>How can we help you?</Text>
        
        <View style={styles.card}>
          <Ionicons name="call" size={24} color={theme.teal} />
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Call Us</Text>
            <Text style={styles.cardText}>+92 300 1234567</Text>
            <Text style={styles.cardSub}>Mon-Fri, 9am to 6pm PKT</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Ionicons name="mail" size={24} color={theme.teal} />
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Email Us</Text>
            <Text style={styles.cardText}>support@manzil.pk</Text>
            <Text style={styles.cardSub}>We usually respond within 24 hours</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        
        <View style={styles.faqItem}>
          <Text style={styles.faqQ}>How do I cancel a booking?</Text>
          <Text style={styles.faqA}>You can cancel a booking directly from the "My Bookings" page. Select your booking and tap the "Cancel" button. Please note our 24-hour cancellation policy.</Text>
        </View>
        
        <View style={styles.faqItem}>
          <Text style={styles.faqQ}>Can I pay at the hotel?</Text>
          <Text style={styles.faqA}>Yes! We support "Cash on Arrival" for all our verified properties. You can also pay securely online using a credit or debit card.</Text>
        </View>
        
        <View style={styles.faqItem}>
          <Text style={styles.faqQ}>Are taxes included in the price?</Text>
          <Text style={styles.faqA}>Yes, all displayed prices are inclusive of local and federal taxes unless specified otherwise.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bgGray },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: theme.bgWhite,
  },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: theme.textPrimary },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: '700', color: theme.textPrimary, marginBottom: 20 },
  card: { flexDirection: 'row', backgroundColor: theme.bgWhite, padding: 16, borderRadius: 12, marginBottom: 12, alignItems: 'center' },
  cardContent: { marginLeft: 16 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: theme.textPrimary },
  cardText: { fontSize: 14, color: theme.textSecond, marginTop: 4 },
  cardSub: { fontSize: 12, color: theme.textHint, marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: theme.textPrimary, marginTop: 24, marginBottom: 16 },
  faqItem: { marginBottom: 16, backgroundColor: theme.bgWhite, padding: 16, borderRadius: 12 },
  faqQ: { fontSize: 16, fontWeight: '600', color: theme.textPrimary, marginBottom: 8 },
  faqA: { fontSize: 14, color: theme.textSecond, lineHeight: 22 },
});
