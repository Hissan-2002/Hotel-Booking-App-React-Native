import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { useEffect, useMemo, useState } from 'react';
import { Alert, FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { doc, onSnapshot } from 'firebase/firestore';

import { CircleButton } from '@/components/CircleButton';
import { FeaturedHotelCard } from '@/components/FeaturedHotelCard';
import { HotelCard } from '@/components/HotelCard';
import { SectionHeader } from '@/components/SectionHeader';
import { theme } from '@/constants/theme';
import { useAuthContext } from '@/context/AuthContext';
import { useLocation } from '@/context/LocationContext';
import { db } from '@/services/firebase';
import { useHotels } from '@/hooks/useHotels';

export default function HomeScreen() {
  const { user } = useAuthContext();
  const { selectedCity, setSelectedCity, cities } = useLocation();
  const [firstName, setFirstName] = useState('Guest');
  const [email, setEmail] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  
  const [search, setSearch] = useState('');
  const [showCityPicker, setShowCityPicker] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const insets = useSafeAreaInsets();

  const { hotels: popularHotels } = useHotels({ popular: true, city: search.trim() ? undefined : (selectedCity === 'All Cities' ? undefined : selectedCity) });
  const { hotels: cityHotels } = useHotels({ city: search.trim() ? undefined : (selectedCity === 'All Cities' ? undefined : selectedCity) });
  const { hotels: allSearchHotels } = useHotels({ searchText: search.trim() ? search : undefined });

  useEffect(() => {
    if (!user) return;
    const unsub = onSnapshot(doc(db, 'users', user.uid), (snap) => {
      const data = snap.data();
      if (data?.name) setFirstName(data.name.split(' ')[0]);
      if (data?.email) setEmail(data.email);
      if (data?.profileImage) setProfileImage(data.profileImage);
    });
    return unsub;
  }, [user]);

  const searchItems = useMemo(() => allSearchHotels, [allSearchHotels]);

  const defaultAvatar = (
    <View style={[styles.avatar, { alignItems: 'center', justifyContent: 'center', backgroundColor: theme.tealLight }]}>
      <Ionicons name="person" size={24} color={theme.teal} />
    </View>
  );

  return (
    <>
      <ScrollView style={styles.container} contentContainerStyle={[styles.content, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 100 }]}>
        <View style={styles.headerRow}>
          <Pressable style={styles.userRow} onPress={() => setShowProfile(true)}>
            {profileImage ? (
              <Image source={profileImage} style={styles.avatar} contentFit="cover" />
            ) : defaultAvatar}
            <View>
              <Text style={styles.hello}>Hello</Text>
              <Text style={styles.name}>{firstName}</Text>
            </View>
          </Pressable>
          <View style={{ flexDirection: 'row', columnGap: 8 }}>
            <CircleButton onPress={() => setShowNotifs(true)}>
              <Ionicons name="notifications-outline" size={18} color={theme.textPrimary} />
            </CircleButton>
            <CircleButton onPress={() => router.push('/(tabs)/profile')}>
              <Ionicons name="settings-outline" size={18} color={theme.textPrimary} />
            </CircleButton>
          </View>
        </View>

        <View style={styles.searchRow}>
          <Pressable style={styles.locPill} onPress={() => setShowCityPicker(true)}>
            <Ionicons name="location-outline" size={14} color={theme.teal} />
            <Text style={styles.locText}>{selectedCity === 'All Cities' ? 'PAKISTAN' : `${selectedCity.toUpperCase()}, PAK`}</Text>
            <Ionicons name="chevron-down" size={12} color={theme.teal} />
          </Pressable>
          <View style={styles.searchBar}>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search hotels or city..."
              placeholderTextColor={theme.textHint}
              style={{ flex: 1, outlineStyle: 'none' } as any}
            />
            <Ionicons name="search-outline" size={18} color={theme.textSecond} />
          </View>
        </View>

        {search.trim() === '' ? (
          <>
            {popularHotels.length > 0 && (
              <>
                <View style={styles.section}>
                  <SectionHeader title={selectedCity === 'All Cities' ? 'Popular in Pakistan' : `Popular in ${selectedCity}`} onSeeAll={() => router.push(`/hotel/list?type=popular&city=${selectedCity === 'All Cities' ? '' : selectedCity}`)} />
                </View>
                <FlatList
                  horizontal
                  pagingEnabled
                  showsHorizontalScrollIndicator={false}
                  data={popularHotels}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => (
                    <View style={{ width: 320, marginRight: 12 }}>
                      <FeaturedHotelCard hotel={item} onPress={() => router.push(`/hotel/${item.id}`)} />
                    </View>
                  )}
                  scrollEventThrottle={16}
                />
              </>
            )}

            <View style={styles.section}>
              <SectionHeader title={selectedCity === 'All Cities' ? 'All Hotels in Pakistan' : `All Hotels in ${selectedCity}`} onSeeAll={() => router.push(`/hotel/list?city=${selectedCity === 'All Cities' ? '' : selectedCity}`)} />
            </View>
            <FlatList
              data={cityHotels}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
              renderItem={({ item }) => <HotelCard hotel={item} onPress={() => router.push(`/hotel/${item.id}`)} />}
              ListEmptyComponent={
                <Text style={{ color: theme.textSecond, textAlign: 'center', marginVertical: 20 }}>
                  No hotels found in {selectedCity}
                </Text>
              }
            />
          </>
        ) : (
          <>
            <View style={styles.section}>
              <SectionHeader title="Search Results" />
            </View>
            <FlatList
              data={searchItems}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
              renderItem={({ item }) => <HotelCard hotel={item} onPress={() => router.push(`/hotel/${item.id}`)} />}
              ListEmptyComponent={
                <Text style={{ color: theme.textSecond, textAlign: 'center', marginVertical: 20 }}>
                  No hotels found for "{search}"
                </Text>
              }
            />
          </>
        )}
      </ScrollView>

      {/* City Picker Modal */}
      <Modal visible={showCityPicker} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select City</Text>
              <Pressable onPress={() => setShowCityPicker(false)}>
                <Ionicons name="close" size={24} color={theme.textPrimary} />
              </Pressable>
            </View>
            <FlatList
              data={cities}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <Pressable
                  style={[styles.cityItem, item === selectedCity && styles.cityItemActive]}
                  onPress={() => {
                    setSelectedCity(item);
                    setShowCityPicker(false);
                  }}
                >
                  <Text style={[styles.cityItemText, item === selectedCity && styles.cityItemTextActive]}>
                    {item}
                  </Text>
                  {item === selectedCity && (
                    <Ionicons name="checkmark" size={20} color={theme.teal} />
                  )}
                </Pressable>
              )}
            />
          </View>
        </View>
      </Modal>

      {/* Profile Dialog */}
      <Modal visible={showProfile} animationType="fade" transparent>
        <Pressable style={styles.modalOverlay} onPress={() => setShowProfile(false)}>
          <Pressable style={styles.dialogContent}>
            <View style={styles.dialogHeader}>
              <Text style={styles.dialogTitle}>Profile</Text>
              <Pressable onPress={() => setShowProfile(false)}>
                <Ionicons name="close" size={24} color={theme.textSecond} />
              </Pressable>
            </View>
            <View style={styles.dialogBody}>
              {profileImage ? (
                <Image source={profileImage} style={styles.dialogAvatar} contentFit="cover" />
              ) : (
                <View style={[styles.dialogAvatar, { alignItems: 'center', justifyContent: 'center', backgroundColor: theme.tealLight }]}>
                  <Ionicons name="person" size={40} color={theme.teal} />
                </View>
              )}
              <Text style={styles.dialogName}>{firstName}</Text>
              <Text style={styles.dialogEmail}>{email}</Text>
              <Pressable 
                style={styles.dialogButton} 
                onPress={() => {
                  setShowProfile(false);
                  router.push('/(tabs)/profile');
                }}
              >
                <Text style={styles.dialogButtonText}>View Full Profile</Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Notifications Modal */}
      <Modal visible={showNotifs} animationType="fade" transparent>
        <Pressable style={styles.modalOverlay} onPress={() => setShowNotifs(false)}>
          <Pressable style={styles.dialogContent}>
            <View style={styles.dialogHeader}>
              <Text style={styles.dialogTitle}>Notifications</Text>
              <Pressable onPress={() => setShowNotifs(false)}>
                <Ionicons name="close" size={24} color={theme.textSecond} />
              </Pressable>
            </View>
            <View style={styles.notifList}>
              <View style={styles.notifItem}>
                <View style={styles.notifIconWrap}>
                  <Ionicons name="calendar" size={20} color={theme.teal} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.notifItemTitle}>Welcome to MANZIL!</Text>
                  <Text style={styles.notifItemDesc}>Start exploring hotels across Pakistan.</Text>
                </View>
              </View>
              <View style={styles.notifItem}>
                <View style={[styles.notifIconWrap, { backgroundColor: '#FFF0E5' }]}>
                  <Ionicons name="star" size={20} color="#FF9800" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.notifItemTitle}>Special Offer</Text>
                  <Text style={styles.notifItemDesc}>Get 10% off on your first booking in Hunza.</Text>
                </View>
              </View>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bgWhite },
  content: { padding: 20, paddingBottom: 100 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  userRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22, marginRight: 10, backgroundColor: '#ececec' },
  hello: { color: theme.textSecond, fontSize: 12 },
  name: { color: theme.textPrimary, fontSize: 16, fontWeight: '700' },
  searchRow: { marginTop: 16, flexDirection: 'row', columnGap: 12 },
  locPill: {
    borderWidth: 1.5,
    borderColor: theme.teal,
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  locText: { marginHorizontal: 6, color: theme.teal, fontWeight: '700', fontSize: 12 },
  searchBar: {
    flex: 1,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#ececec',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.bgWhite,
  },
  section: { marginTop: 20, marginBottom: 12 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: theme.bgWhite,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ececec',
  },
  modalTitle: { fontSize: 18, fontWeight: '700', color: theme.textPrimary },
  cityItem: { paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#ececec', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cityItemActive: { backgroundColor: theme.tealLight },
  cityItemText: { color: theme.textPrimary, fontSize: 16 },
  cityItemTextActive: { color: theme.teal, fontWeight: '600' },
  
  // Dialog styles
  dialogContent: {
    backgroundColor: theme.bgWhite,
    margin: 20,
    marginBottom: 40,
    borderRadius: 20,
    padding: 20,
    alignSelf: 'stretch',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  dialogHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  dialogTitle: { fontSize: 20, fontWeight: '700', color: theme.textPrimary },
  dialogBody: { alignItems: 'center' },
  dialogAvatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 16, backgroundColor: '#ececec' },
  dialogName: { fontSize: 22, fontWeight: '700', color: theme.textPrimary },
  dialogEmail: { fontSize: 14, color: theme.textSecond, marginTop: 4 },
  dialogButton: {
    marginTop: 24,
    backgroundColor: theme.teal,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  dialogButtonText: { color: theme.bgWhite, fontWeight: '700', fontSize: 16 },
  
  notifList: { marginTop: 10 },
  notifItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  notifIconWrap: { width: 44, height: 44, borderRadius: 22, backgroundColor: theme.tealLight, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  notifItemTitle: { fontSize: 16, fontWeight: '600', color: theme.textPrimary, marginBottom: 4 },
  notifItemDesc: { fontSize: 13, color: theme.textSecond },
});
