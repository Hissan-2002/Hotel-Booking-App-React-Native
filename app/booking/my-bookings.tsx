import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View, Alert, TouchableOpacity, Modal } from 'react-native';
import { collection, getDocs, query, where, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { format } from 'date-fns';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from '@/constants/theme';
import { useAuthContext } from '@/context/AuthContext';
import { db } from '@/services/firebase';
import { formatPrice } from '@/utils/formatters';

type BookingData = {
  id: string;
  hotelName: string;
  checkInDate: any;
  checkOutDate: any;
  totalPrice: number;
  status: string;
  roomType: string;
  roomsCount: number;
  guests: number;
  createdAt: any;
};

export default function MyBookingsRoute() {
  const { user } = useAuthContext();
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelModal, setCancelModal] = useState<{ visible: boolean; id: string; hotelName: string }>({ visible: false, id: '', hotelName: '' });
  const [removeModal, setRemoveModal] = useState<{ visible: boolean; id: string; hotelName: string }>({ visible: false, id: '', hotelName: '' });
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user) return;
      try {
        const q = query(
          collection(db, 'bookings'),
          where('userId', '==', user.uid)
        );
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BookingData));
        
        // Sort in memory to avoid needing a Firestore composite index
        data.sort((a, b) => {
          const dateA = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : 0;
          const dateB = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : 0;
          return dateB - dateA;
        });
        
        setBookings(data);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  const handleCancel = (id: string, hotelName: string) => {
    setCancelModal({ visible: true, id, hotelName });
  };

  const handleRemove = (id: string, hotelName: string) => {
    setRemoveModal({ visible: true, id, hotelName });
  };

  const confirmRemove = async () => {
    try {
      await deleteDoc(doc(db, 'bookings', removeModal.id));
      setBookings(prev => prev.filter(b => b.id !== removeModal.id));
      setRemoveModal({ visible: false, id: '', hotelName: '' });
    } catch (e) {
      console.error(e);
      Alert.alert('Permission Error', 'Could not remove. Please ensure Firestore rules allow delete.');
    }
  };

  const confirmCancel = async () => {
    try {
      await updateDoc(doc(db, 'bookings', cancelModal.id), { status: 'cancelled' });
      // Updates UI instantly to cancelled, DOES NOT remove from list
      setBookings(prev => prev.map(b => b.id === cancelModal.id ? { ...b, status: 'cancelled' } : b));
      setCancelModal({ visible: false, id: '', hotelName: '' });
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Could not cancel booking.');
    }
  };

  const renderItem = ({ item }: { item: BookingData }) => {
    const checkIn = item.checkInDate?.toDate ? item.checkInDate.toDate() : new Date();
    const checkOut = item.checkOutDate?.toDate ? item.checkOutDate.toDate() : new Date();
    
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.hotelName}>{item.hotelName}</Text>
          <View style={[styles.statusBadge, item.status === 'confirmed' ? styles.statusConfirmed : (item.status === 'cancelled' ? styles.statusCancelled : styles.statusPending)]}>
            <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
          </View>
        </View>
        
        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <Ionicons name="calendar-outline" size={16} color={theme.textSecond} />
            <Text style={styles.detailText}>{format(checkIn, 'dd MMM')} - {format(checkOut, 'dd MMM')}</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="bed-outline" size={16} color={theme.textSecond} />
            <Text style={styles.detailText}>{item.roomsCount}x {item.roomType}</Text>
          </View>
        </View>
        
        <View style={styles.footerRow}>
          <Text style={styles.price}>{formatPrice(item.totalPrice)}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.guestText}>{item.guests} Guests</Text>
            {item.status === 'confirmed' && (
              <TouchableOpacity activeOpacity={0.7} style={styles.cancelBtn} onPress={() => handleCancel(item.id, item.hotelName)}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
            )}
            {item.status === 'cancelled' && (
              <TouchableOpacity activeOpacity={0.7} style={[styles.cancelBtn, { backgroundColor: '#FF8888' }]} onPress={() => handleRemove(item.id, item.hotelName)}>
                <Text style={styles.cancelBtnText}>Remove</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>My Bookings</Text>
        <View style={{ width: 40 }} />
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.teal} />
        </View>
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 20 }]}
          renderItem={renderItem}
          ListEmptyComponent={
            <View style={styles.center}>
              <Ionicons name="calendar-outline" size={64} color="#ccc" />
              <Text style={styles.emptyText}>You haven't made any bookings yet.</Text>
            </View>
          }
        />
      )}

      <Modal visible={cancelModal.visible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Ionicons name="warning" size={48} color="#FF4444" style={{ marginBottom: 16 }} />
            <Text style={styles.modalTitle}>Cancel Booking</Text>
            <Text style={styles.modalDesc}>Are you sure you want to cancel your booking at {cancelModal.hotelName}?</Text>
            
            <View style={styles.modalActions}>
              <TouchableOpacity style={[styles.modalBtn, styles.modalBtnNo]} onPress={() => setCancelModal({ visible: false, id: '', hotelName: '' })}>
                <Text style={styles.modalBtnNoText}>Keep It</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalBtn, styles.modalBtnYes]} onPress={confirmCancel}>
                <Text style={styles.modalBtnYesText}>Yes, Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={removeModal.visible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Ionicons name="trash" size={48} color="#FF4444" style={{ marginBottom: 16 }} />
            <Text style={styles.modalTitle}>Remove Booking</Text>
            <Text style={styles.modalDesc}>Are you sure you want to permanently remove this cancelled booking from your history?</Text>
            
            <View style={styles.modalActions}>
              <TouchableOpacity style={[styles.modalBtn, styles.modalBtnNo]} onPress={() => setRemoveModal({ visible: false, id: '', hotelName: '' })}>
                <Text style={styles.modalBtnNoText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalBtn, styles.modalBtnYes]} onPress={confirmRemove}>
                <Text style={styles.modalBtnYesText}>Yes, Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    paddingBottom: 16,
    backgroundColor: theme.bgWhite,
  },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: theme.textPrimary },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 50 },
  list: { padding: 20 },
  emptyText: { marginTop: 16, fontSize: 16, color: theme.textSecond },
  
  card: {
    backgroundColor: theme.bgWhite,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  hotelName: { fontSize: 18, fontWeight: '700', color: theme.textPrimary, flex: 1, marginRight: 12 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  statusConfirmed: { backgroundColor: '#E8F5E9' },
  statusPending: { backgroundColor: '#FFF3E0' },
  statusCancelled: { backgroundColor: '#FFEbee' },
  statusText: { fontSize: 10, fontWeight: '700', color: theme.textPrimary },
  
  detailsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  detailItem: { flexDirection: 'row', alignItems: 'center' },
  detailText: { marginLeft: 6, fontSize: 13, color: theme.textSecond },
  
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  price: { fontSize: 18, fontWeight: '700', color: theme.teal },
  guestText: { fontSize: 13, color: theme.textSecond, marginRight: 12 },
  cancelBtn: { paddingHorizontal: 12, paddingVertical: 6, backgroundColor: '#FF4444', borderRadius: 8 },
  cancelBtnText: { color: theme.bgWhite, fontSize: 12, fontWeight: '600' },
  
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  modalCard: { width: '100%', backgroundColor: theme.bgWhite, borderRadius: 24, padding: 24, alignItems: 'center' },
  modalTitle: { fontSize: 22, fontWeight: '700', color: theme.textPrimary, marginBottom: 8 },
  modalDesc: { fontSize: 15, color: theme.textSecond, textAlign: 'center', marginBottom: 24, lineHeight: 22 },
  modalActions: { flexDirection: 'row', gap: 12, width: '100%' },
  modalBtn: { flex: 1, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  modalBtnNo: { backgroundColor: '#F0F0F0' },
  modalBtnNoText: { color: theme.textPrimary, fontWeight: '700', fontSize: 15 },
  modalBtnYes: { backgroundColor: '#FF4444' },
  modalBtnYesText: { color: theme.bgWhite, fontWeight: '700', fontSize: 15 },
});
