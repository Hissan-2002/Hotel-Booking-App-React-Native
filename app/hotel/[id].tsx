import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, ScrollView, StyleSheet, Text, View, Linking, Modal, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { deleteDoc, doc, onSnapshot, setDoc } from 'firebase/firestore';

import { CircleButton } from '@/components/CircleButton';
import { FacilityTile } from '@/components/FacilityTile';
import { PillButton } from '@/components/PillButton';
import { RatingBadge } from '@/components/RatingBadge';
import { SectionHeader } from '@/components/SectionHeader';
import { theme } from '@/constants/theme';
import { useAuthContext } from '@/context/AuthContext';
import { db } from '@/services/firebase';
import { Hotel } from '@/types';
import { formatPricePerNight } from '@/utils/formatters';

import hotelsData from '@/data/hotels.json';

export default function HotelDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuthContext();
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [loading, setLoading] = useState(true);
  const [favorite, setFavorite] = useState(false);
  const [showFacilities, setShowFacilities] = useState(false);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    // Load from local JSON
    const found = (hotelsData.hotels as unknown as Hotel[]).find((h) => h.id === id);
    if (found) {
      setHotel(found);
    }
    setLoading(false);
  }, [id]);

  useEffect(() => {
    if (!user || !id) {
      return;
    }

    const unsub = onSnapshot(doc(db, 'users', user.uid, 'favorites', id), (snap) => {
      setFavorite(snap.exists());
    });

    return unsub;
  }, [user, id]);

  const toggleFavorite = async () => {
    if (!user || !hotel) {
      return;
    }

    const ref = doc(db, 'users', user.uid, 'favorites', hotel.id);
    if (favorite) {
      await deleteDoc(ref);
    } else {
      await setDoc(ref, hotel);
    }
  };

  const image = useMemo(() => hotel?.imageUrls?.[0] ?? '', [hotel]);

  if (loading || !hotel) {
    return <View style={styles.loading}><ActivityIndicator color={theme.teal} /></View>;
  }

  return (
    <View style={styles.root}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 110 }}>
        <View style={styles.imageWrap}>
          <Image source={{ uri: image }} style={styles.image} contentFit="cover" />
          <View style={[styles.overlayTop, { top: insets.top + 10 }]}>
            <CircleButton onPress={() => router.back()}><Ionicons name="arrow-back" size={20} color={theme.textPrimary} /></CircleButton>
            <View style={{ flexDirection: 'row', columnGap: 8 }}>
              <CircleButton onPress={toggleFavorite}><Ionicons name={favorite ? 'heart' : 'heart-outline'} size={19} color={favorite ? '#FF4444' : theme.textPrimary} /></CircleButton>
              <CircleButton><Ionicons name="ellipsis-horizontal" size={19} color={theme.textPrimary} /></CircleButton>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.titleRow}><Text style={styles.title}>{hotel.name}</Text><RatingBadge rating={hotel.rating} /></View>
          <View style={styles.metaRow}><View style={{ flexDirection: 'row', alignItems: 'center' }}><Ionicons name="location-outline" size={15} color={theme.textSecond} /><Text style={styles.location}>{hotel.location}</Text></View><Text style={styles.price}>{formatPricePerNight(hotel.pricePerNight)}</Text></View>
          <View style={styles.divider} />

          <SectionHeader title="Facilities" onSeeAll={() => setShowFacilities(true)} />
          <FlatList data={hotel.facilities.slice(0, 4)} keyExtractor={(i, idx) => `${i.name}-${idx}`} numColumns={4} scrollEnabled={false} renderItem={({ item }) => <FacilityTile label={item.name} />} style={{ marginTop: 10 }} />

          <View style={styles.divider} />
          <View style={styles.ownerRow}>
            <View style={[styles.ownerAvatar, { alignItems: 'center', justifyContent: 'center' }]}>
              <Ionicons name="person" size={20} color={theme.textSecond} />
            </View>
            <View style={{ flex: 1 }}><Text style={styles.ownerLabel}>Owner</Text><Text style={styles.ownerName}>{hotel.ownerName}</Text></View>
            <CircleButton onPress={() => Linking.openURL(`tel:${hotel.ownerPhone}`)}><Ionicons name="call-outline" size={18} color={theme.textPrimary} /></CircleButton>
            <CircleButton style={{ marginLeft: 8 }} onPress={() => Linking.openURL(`sms:${hotel.ownerPhone}`)}><Ionicons name="chatbubble-ellipses-outline" size={18} color={theme.textPrimary} /></CircleButton>
          </View>

          <View style={styles.divider} />
          <Text style={styles.descTitle}>Description</Text>
          <Text style={styles.desc}>{hotel.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.bottom}><PillButton label="Book Now" onPress={() => router.push(`/booking/${hotel.id}?name=${encodeURIComponent(hotel.name)}&price=${hotel.pricePerNight}&image=${encodeURIComponent(image)}`)} /></View>

      <Modal visible={showFacilities} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>All Facilities</Text>
              <Pressable onPress={() => setShowFacilities(false)}>
                <Ionicons name="close" size={24} color={theme.textPrimary} />
              </Pressable>
            </View>
            <FlatList
              data={hotel.facilities}
              keyExtractor={(i, idx) => `${i.name}-${idx}`}
              renderItem={({ item }) => (
                <View style={styles.facilityListItem}>
                  <FacilityTile label={item.name} />
                </View>
              )}
              numColumns={2}
              contentContainerStyle={{ padding: 20 }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.bgWhite },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.bgWhite },
  container: { flex: 1 },
  imageWrap: { height: 280 },
  image: { width: '100%', height: 280 },
  overlayTop: { position: 'absolute', top: 44, left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between' },
  content: { padding: 20 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '700', color: theme.textPrimary, flex: 1, marginRight: 8 },
  metaRow: { marginTop: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  location: { marginLeft: 5, color: theme.textSecond },
  price: { color: theme.textSecond, fontSize: 12 },
  divider: { marginVertical: 16, height: 1, backgroundColor: '#E8E8E8' },
  ownerRow: { flexDirection: 'row', alignItems: 'center' },
  ownerAvatar: { width: 44, height: 44, borderRadius: 22, marginRight: 10, backgroundColor: '#ececec' },
  ownerLabel: { fontSize: 11, color: theme.textSecond },
  ownerName: { fontSize: 15, color: theme.textPrimary, fontWeight: '700' },
  descTitle: { fontSize: 18, color: theme.textPrimary, fontWeight: '700' },
  desc: { marginTop: 8, color: theme.textSecond, lineHeight: 21 },
  bottom: { position: 'absolute', left: 20, right: 20, bottom: 20 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: theme.bgWhite, borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '80%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: '#ececec' },
  modalTitle: { fontSize: 18, fontWeight: '700', color: theme.textPrimary },
  facilityListItem: { flex: 1, margin: 4 },
});
