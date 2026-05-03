import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { addDoc, collection, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { format } from 'date-fns';

import { InputField } from '@/components/InputField';
import { PillButton } from '@/components/PillButton';
import { theme } from '@/constants/theme';
import { useAuthContext } from '@/context/AuthContext';
import { db } from '@/services/firebase';
import { formatPrice } from '@/utils/formatters';

export default function PaymentRoute() {
  const params = useLocalSearchParams<{ 
    hotelId: string; 
    hotelName: string; 
    hotelImage: string;
    checkIn: string;
    checkOut: string;
    checkInTime: string;
    guests: string;
    roomsCount: string;
    roomType: string;
    totalNights: string;
    pricePerNight: string;
    totalPrice: string;
  }>();

  const { user } = useAuthContext();
  const [method, setMethod] = useState<'card' | 'cash_on_arrival'>('cash_on_arrival');
  const [card, setCard] = useState('');
  const [exp, setExp] = useState('');
  const [cvv, setCvv] = useState('');
  const [holder, setHolder] = useState('');
  const [loading, setLoading] = useState(false);

  const confirm = async () => {
    if (method === 'card' && (!card || !exp || !cvv || !holder)) {
      Alert.alert('Invalid Card', 'Please complete card details.');
      return;
    }

    if (!user) {
      Alert.alert('Error', 'User not authenticated.');
      return;
    }

    try {
      setLoading(true);
      
      const checkInDate = new Date(params.checkIn ?? '');
      const checkOutDate = new Date(params.checkOut ?? '');

      // Check for double booking
      const q = query(
        collection(db, 'bookings'),
        where('userId', '==', user.uid),
        where('hotelId', '==', params.hotelId),
        where('status', '==', 'confirmed')
      );
      
      const snapshot = await getDocs(q);
      const isDoubleBooking = snapshot.docs.some(doc => {
        const data = doc.data();
        if (!data.checkInDate || !data.checkOutDate) return false;
        
        let existingIn, existingOut;
        try {
          existingIn = typeof data.checkInDate.toDate === 'function' ? data.checkInDate.toDate() : new Date(data.checkInDate);
          existingOut = typeof data.checkOutDate.toDate === 'function' ? data.checkOutDate.toDate() : new Date(data.checkOutDate);
        } catch (err) {
          return false;
        }

        // Check if dates overlap
        return checkInDate < existingOut && checkOutDate > existingIn;
      });

      if (isDoubleBooking) {
        Alert.alert('Double Booking', 'You already have a confirmed booking for this hotel during these dates.');
        setLoading(false);
        return;
      }

      await addDoc(collection(db, 'bookings'), {
        userId: user.uid,
        hotelId: params.hotelId,
        hotelName: decodeURIComponent(params.hotelName ?? ''),
        hotelImage: decodeURIComponent(params.hotelImage ?? ''),
        checkInDate,
        checkOutDate,
        checkInTime: params.checkInTime,
        guests: Number(params.guests),
        roomsCount: Number(params.roomsCount),
        roomType: params.roomType,
        totalNights: Number(params.totalNights),
        pricePerNight: Number(params.pricePerNight),
        totalPrice: Number(params.totalPrice),
        status: 'confirmed',
        paymentMethod: method,
        createdAt: serverTimestamp(),
      });
      
      router.replace(`/booking/confirmation?hotelName=${encodeURIComponent(params.hotelName ?? '')}`);
    } catch (e) {
      console.error("Payment Confirmation Error:", e);
      Alert.alert('Payment Error', e instanceof Error ? e.message : 'Failed to confirm payment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Pressable style={styles.back} onPress={() => router.back()}><Ionicons name="arrow-back" size={20} color={theme.textPrimary} /></Pressable>
        <Text style={styles.headerTitle}>Review & Payment</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.hotelName}>{decodeURIComponent(params.hotelName ?? '')}</Text>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Dates:</Text>
          <Text style={styles.summaryValue}>
            {format(new Date(params.checkIn ?? ''), 'dd MMM')} - {format(new Date(params.checkOut ?? ''), 'dd MMM yyyy')}
          </Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Duration:</Text>
          <Text style={styles.summaryValue}>{params.totalNights} Nights</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Room:</Text>
          <Text style={styles.summaryValue}>{params.roomsCount}x {params.roomType}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Guests:</Text>
          <Text style={styles.summaryValue}>{params.guests} People</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Price:</Text>
          <Text style={styles.amount}>{formatPrice(Number(params.totalPrice ?? 0))}</Text>
        </View>
      </View>

      <Text style={styles.section}>Select Payment Method</Text>

      <Pressable style={styles.option} onPress={() => setMethod('card')}>
        <View style={styles.optionRow}><View style={styles.left}><View style={[styles.radio, method === 'card' && styles.radioOn]} /><Text style={styles.optionText}>Credit / Debit Card</Text></View></View>
        {method === 'card' ? <View style={{ marginTop: 12, rowGap: 10 }}><InputField placeholder="Card Number" value={card} onChangeText={setCard} keyboardType="number-pad" /><View style={{ flexDirection: 'row' }}><View style={{ flex: 1 }}><InputField placeholder="MM/YY" value={exp} onChangeText={setExp} /></View><View style={{ width: 12 }} /><View style={{ flex: 1 }}><InputField placeholder="CVV" value={cvv} onChangeText={setCvv} secureTextEntry keyboardType="number-pad" /></View></View><InputField placeholder="Card Holder Name" value={holder} onChangeText={setHolder} /></View> : null}
      </Pressable>

      <Pressable style={[styles.option, styles.cash]} onPress={() => setMethod('cash_on_arrival')}>
        <View style={styles.optionRow}><View style={styles.left}><View style={[styles.radio, method === 'cash_on_arrival' && styles.radioOn]} /><Text style={styles.optionText}>Cash on Arrival</Text></View><Ionicons name="wallet-outline" size={20} color={theme.textPrimary} /></View>
      </Pressable>

      <View style={{ marginTop: 24 }}><PillButton label="Confirm & Book" onPress={confirm} loading={loading} /></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bgGray },
  content: { padding: 20, paddingTop: 50, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  back: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.bgWhite, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, color: theme.textPrimary, fontWeight: '700' },
  
  summaryCard: { backgroundColor: theme.bgWhite, borderRadius: 16, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  hotelName: { fontSize: 20, fontWeight: '700', color: theme.textPrimary, marginBottom: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  summaryLabel: { color: theme.textSecond, fontSize: 14 },
  summaryValue: { color: theme.textPrimary, fontSize: 14, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 12 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: 16, fontWeight: '700', color: theme.textPrimary },
  amount: { fontSize: 22, color: theme.teal, fontWeight: '700' },
  
  section: { marginTop: 10, marginBottom: 12, color: theme.textPrimary, fontWeight: '700', fontSize: 16 },
  option: { borderRadius: 12, backgroundColor: theme.bgWhite, padding: 14, marginBottom: 12 },
  cash: { minHeight: 64, justifyContent: 'center' },
  optionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  left: { flexDirection: 'row', alignItems: 'center' },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: theme.textSecond, marginRight: 10 },
  radioOn: { borderColor: theme.teal, backgroundColor: theme.teal },
  optionText: { color: theme.textPrimary, fontWeight: '600' },
});
