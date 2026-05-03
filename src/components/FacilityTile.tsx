import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/colors';

type FacilityTileProps = {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
};

const getIconForFacility = (name: string): keyof typeof Ionicons.glyphMap => {
  const n = name.toLowerCase();
  if (n.includes('wifi')) return 'wifi';
  if (n.includes('pool')) return 'water';
  if (n.includes('gym')) return 'barbell';
  if (n.includes('spa')) return 'leaf';
  if (n.includes('restaurant')) return 'restaurant';
  if (n.includes('bed')) return 'bed';
  if (n.includes('bath')) return 'water-outline';
  if (n.includes('mall')) return 'cart';
  if (n.includes('view')) return 'image';
  if (n.includes('garden')) return 'leaf-outline';
  return 'apps-outline';
};

export const FacilityTile = ({ label, icon }: FacilityTileProps) => {
  const displayIcon = icon || getIconForFacility(label);
  return (
    <View style={styles.tile}>
      <Ionicons name={displayIcon} size={24} color={Colors.textSecondary} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tile: {
    minWidth: 70,
    flex: 1,
    backgroundColor: Colors.screenBackground,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 4,
  },
  label: {
    marginTop: 8,
    fontSize: 11,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
