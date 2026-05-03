import { Ionicons } from '@expo/vector-icons';
import { Calendar } from 'react-native-calendars';
import { addDays, format, differenceInDays } from 'date-fns';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CircleButton } from '@/components/CircleButton';
import { PillButton } from '@/components/PillButton';
import { theme } from '@/constants/theme';
import { useAuthContext } from '@/context/AuthContext';
import { formatPrice, formatPricePerNight } from '@/utils/formatters';

const roomTypes = [
  { id: 'standard', name: 'Standard Room', multiplier: 1 },
  { id: 'deluxe', name: 'Deluxe Room', multiplier: 1.5 },
  { id: 'suite', name: 'Luxury Suite', multiplier: 2.5 },
];

const checkInTimes = ['12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM'];

export default function BookingRoute() {
  const { hotelId, name, price, image } = useLocalSearchParams<{ hotelId: string; name: string; price: string; image: string }>();
  const { user } = useAuthContext();
  
  const [roomsCount, setRoomsCount] = useState(1);
  const [guests, setGuests] = useState(2);
  const [roomType, setRoomType] = useState(roomTypes[0]);
  const [checkInTime, setCheckInTime] = useState(checkInTimes[2]);
  
  const [checkIn, setCheckIn] = useState<Date | null>(new Date());
  const [checkOut, setCheckOut] = useState<Date | null>(addDays(new Date(), 2));
  const [selectingDate, setSelectingDate] = useState<'in' | 'out'>('in');

  const numPrice = Number(price ?? 0);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    return Math.max(1, differenceInDays(checkOut, checkIn));
  }, [checkIn, checkOut]);

  const total = useMemo(() => {
    return numPrice * roomType.multiplier * roomsCount * nights;
  }, [numPrice, roomType, roomsCount, nights]);

  const markedDates = useMemo(() => {
    const dates: Record<string, any> = {};
    if (checkIn) {
      dates[format(checkIn, 'yyyy-MM-dd')] = { color: theme.teal, textColor: theme.bgWhite, startingDay: true, endingDay: !checkOut };
    }
    if (checkIn && checkOut) {
      const start = format(checkIn, 'yyyy-MM-dd');
      const end = format(checkOut, 'yyyy-MM-dd');
      let curr = addDays(checkIn, 1);
      
      while (curr < checkOut) {
        dates[format(curr, 'yyyy-MM-dd')] = { color: theme.tealLight, textColor: theme.textPrimary };
        curr = addDays(curr, 1);
      }
      dates[end] = { color: theme.teal, textColor: theme.bgWhite, endingDay: true };
    }
    return dates;
  }, [checkIn, checkOut]);

  const handleDayPress = (day: any) => {
    const date = new Date(`${day.dateString}T00:00:00`);
    if (selectingDate === 'in') {
      setCheckIn(date);
      if (checkOut && date >= checkOut) {
        setCheckOut(addDays(date, 1));
      }
      setSelectingDate('out');
    } else {
      if (checkIn && date <= checkIn) {
        setCheckIn(date);
        setCheckOut(null);
      } else {
        setCheckOut(date);
      }
      setSelectingDate('in');
    }
  };

  const confirm = async () => {
    if (!user) {
      Alert.alert('Auth Required', 'Please login again.');
      return;
    }

    if (!checkIn || !checkOut) {
      Alert.alert('Incomplete', 'Please select check-in and check-out dates.');
      return;
    }

    // We pass data to payment screen which handles storing
    const params = new URLSearchParams({
      hotelId: hotelId ?? '',
      hotelName: name ?? '',
      hotelImage: image ?? '',
      checkIn: checkIn.toISOString(),
      checkOut: checkOut.toISOString(),
      checkInTime,
      guests: guests.toString(),
      roomsCount: roomsCount.toString(),
      roomType: roomType.name,
      totalNights: nights.toString(),
      pricePerNight: (numPrice * roomType.multiplier).toString(),
      totalPrice: total.toString()
    });

    router.push(`/booking/payment?${params.toString()}`);
  };

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.top}>
          <CircleButton onPress={() => router.back()}><Ionicons name="arrow-back" size={20} color={theme.textPrimary} /></CircleButton>
          <Text style={styles.headerTitle}>Booking Details</Text>
          <View style={{ width: 40 }} />
        </View>

        <Text style={styles.hotelName}>{decodeURIComponent(name ?? '')}</Text>
        <Text style={styles.basePrice}>Base: {formatPricePerNight(numPrice)}</Text>

        <Text style={styles.sectionTitle}>Select Dates</Text>
        <View style={styles.dateSelectors}>
          <Pressable 
            style={[styles.dateBtn, selectingDate === 'in' && styles.dateBtnActive]} 
            onPress={() => setSelectingDate('in')}
          >
            <Text style={styles.dateLabel}>Check-In</Text>
            <Text style={[styles.dateValue, selectingDate === 'in' && styles.dateValueActive]}>
              {checkIn ? format(checkIn, 'dd MMM yyyy') : 'Select Date'}
            </Text>
          </Pressable>
          <Pressable 
            style={[styles.dateBtn, selectingDate === 'out' && styles.dateBtnActive]} 
            onPress={() => setSelectingDate('out')}
          >
            <Text style={styles.dateLabel}>Check-Out</Text>
            <Text style={[styles.dateValue, selectingDate === 'out' && styles.dateValueActive]}>
              {checkOut ? format(checkOut, 'dd MMM yyyy') : 'Select Date'}
            </Text>
          </Pressable>
        </View>

        <Calendar
          markingType="period"
          markedDates={markedDates}
          onDayPress={handleDayPress}
          theme={{ selectedDayBackgroundColor: theme.teal, todayTextColor: theme.teal, arrowColor: theme.teal }}
          style={{ marginTop: 16, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#ececec' }}
        />

        <Text style={styles.sectionTitle}>Room Type</Text>
        <View style={styles.roomGrid}>
          {roomTypes.map((rt) => {
            const active = rt.id === roomType.id;
            return (
              <Pressable 
                key={rt.id} 
                style={[styles.roomCard, active && styles.roomCardActive]} 
                onPress={() => setRoomType(rt)}
              >
                <Text style={[styles.roomName, active && styles.roomNameActive]}>{rt.name}</Text>
                <Text style={[styles.roomMultiplier, active && styles.roomMultiplierActive]}>
                  {rt.multiplier === 1 ? 'Base Price' : `+${(rt.multiplier - 1) * 100}%`}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.counterRow}>
          <Text style={styles.sectionTitle}>Number of Rooms</Text>
          <View style={styles.counter}>
            <CircleButton onPress={() => setRoomsCount((p) => Math.max(1, p - 1))}>
              <Ionicons name="remove" size={18} color={theme.textPrimary} />
            </CircleButton>
            <Text style={styles.count}>{roomsCount}</Text>
            <CircleButton style={{ backgroundColor: theme.teal }} onPress={() => setRoomsCount((p) => p + 1)}>
              <Ionicons name="add" size={18} color={theme.bgWhite} />
            </CircleButton>
          </View>
        </View>

        <View style={styles.counterRow}>
          <Text style={styles.sectionTitle}>Number of Guests</Text>
          <View style={styles.counter}>
            <CircleButton onPress={() => setGuests((p) => Math.max(1, p - 1))}>
              <Ionicons name="remove" size={18} color={theme.textPrimary} />
            </CircleButton>
            <Text style={styles.count}>{guests}</Text>
            <CircleButton style={{ backgroundColor: theme.teal }} onPress={() => setGuests((p) => p + 1)}>
              <Ionicons name="add" size={18} color={theme.bgWhite} />
            </CircleButton>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Check-in Time</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
          {checkInTimes.map((s) => {
            const active = s === checkInTime;
            return (
              <Pressable 
                key={s} 
                style={[styles.slot, active ? styles.slotOn : styles.slotOff]} 
                onPress={() => setCheckInTime(s)}
              >
                <Text style={[styles.slotText, active ? styles.slotTextOn : styles.slotTextOff]}>{s}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total ({nights} Nights)</Text>
          <Text style={styles.totalPrice}>{formatPrice(total)}</Text>
        </View>
        
      </ScrollView>

      <View style={styles.bottom}>
        <PillButton label="Proceed to Payment" onPress={confirm} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.bgWhite },
  content: { padding: 20, paddingBottom: 110, paddingTop: 50 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: theme.textPrimary },
  
  hotelName: { fontSize: 24, fontWeight: '700', color: theme.textPrimary, marginTop: 20 },
  basePrice: { fontSize: 14, color: theme.textSecond, marginTop: 4 },
  
  sectionTitle: { fontSize: 18, fontWeight: '700', color: theme.textPrimary, marginTop: 24, marginBottom: 12 },
  
  dateSelectors: { flexDirection: 'row', gap: 12 },
  dateBtn: { flex: 1, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#ececec', backgroundColor: theme.bgWhite },
  dateBtnActive: { borderColor: theme.teal, backgroundColor: theme.tealLight },
  dateLabel: { fontSize: 12, color: theme.textSecond },
  dateValue: { fontSize: 16, fontWeight: '600', color: theme.textPrimary, marginTop: 4 },
  dateValueActive: { color: theme.teal },
  
  roomGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  roomCard: { flex: 1, minWidth: '30%', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#ececec', backgroundColor: theme.bgWhite, alignItems: 'center' },
  roomCardActive: { borderColor: theme.teal, backgroundColor: theme.teal },
  roomName: { fontSize: 13, fontWeight: '600', color: theme.textPrimary, textAlign: 'center' },
  roomNameActive: { color: theme.bgWhite },
  roomMultiplier: { fontSize: 11, color: theme.textSecond, marginTop: 4 },
  roomMultiplierActive: { color: theme.tealLight },

  counterRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 },
  counter: { flexDirection: 'row', alignItems: 'center', columnGap: 10 },
  count: { minWidth: 28, textAlign: 'center', fontSize: 20, fontWeight: '700' },
  
  slot: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 30, marginRight: 10 },
  slotOn: { backgroundColor: theme.teal },
  slotOff: { backgroundColor: '#f5f5f5' },
  slotText: { fontSize: 14, fontWeight: '600' },
  slotTextOn: { color: theme.bgWhite },
  slotTextOff: { color: theme.textPrimary },
  
  totalRow: { marginTop: 24, padding: 16, backgroundColor: '#f8f8f8', borderRadius: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: 16, color: theme.textSecond, fontWeight: '600' },
  totalPrice: { fontSize: 24, fontWeight: '700', color: theme.teal },
  
  bottom: { position: 'absolute', left: 20, right: 20, bottom: 20 },
});
