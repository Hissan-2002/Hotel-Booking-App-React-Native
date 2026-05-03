import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import * as ImagePicker from 'expo-image-picker';

import { PillButton } from '@/components/PillButton';
import { theme } from '@/constants/theme';
import { useAuthContext } from '@/context/AuthContext';
import { db } from '@/services/firebase';

export default function ProfileTab() {
  const { user, logout } = useAuthContext();
  const [name, setName] = useState('Guest');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editImage, setEditImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!user) return;
    const unsub = onSnapshot(doc(db, 'users', user.uid), (snap) => {
      const data = snap.data();
      if (data?.name) setName(data.name);
      if (data?.email) setEmail(data.email);
      if (data?.phone) setPhone(data.phone || '');
      if (data?.profileImage) setProfileImage(data.profileImage);
    });
    return unsub;
  }, [user]);

  const openEditModal = () => {
    setEditName(name);
    setEditEmail(email);
    setEditPhone(phone);
    setEditImage(profileImage);
    setIsEditing(true);
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled && result.assets[0].base64) {
      const b64 = `data:image/jpeg;base64,${result.assets[0].base64}`;
      setEditImage(b64);
    }
  };

  const handleSave = async () => {
    if (!user || !editName.trim()) {
      Alert.alert('Invalid', 'Name is required');
      return;
    }

    try {
      setLoading(true);
      await updateDoc(doc(db, 'users', user.uid), {
        name: editName.trim(),
        email: editEmail.trim(),
        phone: editPhone.trim(),
        profileImage: editImage,
      });
      setIsEditing(false);
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out MANZIL - Pakistan's premier hotel booking app! Find luxury hotels, mountain resorts, and beach getaways across Pakistan. Download now!`,
        title: 'Share MANZIL',
      });
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  const menuItems = [
    { label: 'My Bookings', icon: 'calendar-outline', onPress: () => router.push('/booking/my-bookings') },
    { label: 'Saved Favorites', icon: 'heart-outline', onPress: () => router.push('/(tabs)/favorites') },
    { label: 'Help & Support', icon: 'help-circle-outline', onPress: () => router.push('/profile/help') },
    { label: 'Terms & Conditions', icon: 'document-text-outline', onPress: () => router.push('/profile/terms') },
    { label: 'Share App', icon: 'share-social-outline', onPress: handleShare },
  ];

  return (
    <>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}>
        {/* Header Section */}
        <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
          <View style={styles.headerContent}>
            {profileImage ? (
              <Image source={profileImage} style={styles.avatar} contentFit="cover" />
            ) : (
              <View style={[styles.avatar, { alignItems: 'center', justifyContent: 'center' }]}>
                <Ionicons name="person" size={40} color={theme.textSecond} />
              </View>
            )}
            <View style={styles.userInfo}>
              <Text style={styles.nameText}>{name}</Text>
              <Text style={styles.emailText}>{email || 'No email'}</Text>
              <Text style={styles.phoneText}>{phone || 'No phone'}</Text>
            </View>
          </View>

          <Pressable style={styles.editButton} onPress={openEditModal}>
            <Ionicons name="create-outline" size={18} color={theme.teal} />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </Pressable>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <Pressable
              key={index}
              style={styles.menuItem}
              onPress={item.onPress}
            >
              <Ionicons name={item.icon as any} size={20} color={theme.textPrimary} />
              <Text style={styles.menuItemText}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecond} />
            </Pressable>
          ))}
        </View>

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <Pressable
            style={styles.logoutButton}
            onPress={async () => {
              try {
                await logout();
                await AsyncStorage.clear();
                router.replace('/(auth)/login');
              } catch (error) {
                Alert.alert('Error', 'Failed to logout');
              }
            }}
          >
            <Ionicons name="log-out-outline" size={20} color="#FF4444" />
            <Text style={styles.logoutText}>Logout</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal visible={isEditing} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={[styles.modalHeader, { paddingTop: insets.top + 20 }]}>
            <Pressable onPress={() => setIsEditing(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <Pressable onPress={handleSave} disabled={loading}>
              <Text style={[styles.saveText, loading && { opacity: 0.5 }]}>Save</Text>
            </Pressable>
          </View>

          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, alignItems: 'center' }}>
            <Pressable onPress={pickImage} style={styles.imagePickerContainer}>
              {editImage ? (
                <Image source={editImage} style={styles.editAvatar} contentFit="cover" />
              ) : (
                <View style={[styles.editAvatar, { alignItems: 'center', justifyContent: 'center' }]}>
                  <Ionicons name="person" size={50} color={theme.textSecond} />
                </View>
              )}
              <View style={styles.cameraBadge}>
                <Ionicons name="camera" size={16} color={theme.bgWhite} />
              </View>
            </Pressable>
            <Text style={styles.changePhotoText}>Change Photo</Text>

            <View style={styles.formContainer}>
              <Text style={styles.inputLabel}>Name</Text>
              <TextInput style={[styles.input, { outlineStyle: 'none' } as any]} value={editName} onChangeText={setEditName} placeholder="Your Name" />

              <Text style={styles.inputLabel}>Email</Text>
              <TextInput style={[styles.input, { outlineStyle: 'none' } as any]} value={editEmail} onChangeText={setEditEmail} placeholder="Email" keyboardType="email-address" />

              <Text style={styles.inputLabel}>Phone Number</Text>
              <TextInput style={[styles.input, { outlineStyle: 'none' } as any]} value={editPhone} onChangeText={setEditPhone} placeholder="Phone Number" keyboardType="phone-pad" />
            </View>
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bgWhite },
  header: { padding: 20, backgroundColor: theme.tealLight, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerContent: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  avatar: { width: 80, height: 80, borderRadius: 40, marginRight: 16, backgroundColor: '#ccc' },
  userInfo: { flex: 1 },
  nameText: { fontSize: 20, fontWeight: '700', color: theme.textPrimary },
  emailText: { marginTop: 4, color: theme.textSecond, fontSize: 13 },
  phoneText: { marginTop: 2, color: theme.textSecond, fontSize: 13 },
  editButton: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 12, paddingHorizontal: 16, backgroundColor: theme.bgWhite, borderRadius: 12, justifyContent: 'center' },
  editButtonText: { color: theme.teal, fontWeight: '600' },
  menuSection: { padding: 20 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 12, backgroundColor: '#F5F5F5', borderRadius: 12, marginBottom: 12 },
  menuItemText: { flex: 1, marginLeft: 12, fontSize: 16, color: theme.textPrimary, fontWeight: '600' },
  logoutSection: { padding: 20 },
  logoutButton: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 12, backgroundColor: '#FFE5E5', borderRadius: 12, justifyContent: 'center', gap: 8 },
  logoutText: { color: '#FF4444', fontWeight: '700', fontSize: 16 },

  // Edit Modal Styles
  modalContainer: { flex: 1, backgroundColor: theme.bgWhite },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: '#ececec' },
  cancelText: { fontSize: 16, color: theme.textSecond },
  modalTitle: { fontSize: 18, fontWeight: '700', color: theme.textPrimary },
  saveText: { fontSize: 16, fontWeight: '700', color: theme.teal },
  imagePickerContainer: { position: 'relative', marginTop: 20 },
  editAvatar: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#ccc' },
  cameraBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: theme.teal, width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: theme.bgWhite },
  changePhotoText: { marginTop: 12, color: theme.teal, fontWeight: '600', fontSize: 16 },
  formContainer: { width: '100%', marginTop: 30 },
  inputLabel: { fontSize: 14, color: theme.textSecond, marginBottom: 8, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ececec', borderRadius: 12, padding: 16, fontSize: 16, color: theme.textPrimary, marginBottom: 20, backgroundColor: '#FAFAFA' },
});
