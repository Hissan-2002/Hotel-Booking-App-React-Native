import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { DimensionValue, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/colors';
import { Spacing } from '@/constants/spacing';
import { Hotel } from '@/types';
import { formatPricePerNight } from '@/utils/formatters';

import { useFavorite } from '@/hooks/useFavorite';

type HotelCardProps = {
  hotel: Hotel;
  onPress: () => void;
  width?: DimensionValue;
};

export const HotelCard = ({ hotel, onPress, width = '100%' }: HotelCardProps) => {
  const { isFavorite, toggleFavorite } = useFavorite(hotel);

  return (
    <Pressable style={[styles.card, { width }]} onPress={onPress}>
      <View>
        <Image source={hotel.imageUrls[0]} style={styles.image} contentFit="cover" />
        <View style={styles.overlay} />
        <Text style={styles.name}>{hotel.name}</Text>
        
        <Pressable style={styles.favBtn} onPress={toggleFavorite}>
          <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={18} color={isFavorite ? '#FF4444' : Colors.white} />
        </Pressable>

        <View style={styles.badge}>
          <Ionicons name="star" size={12} color={Colors.white} />
          <Text style={styles.badgeText}>{hotel.rating.toFixed(1)}</Text>
        </View>
      </View>

      <View style={styles.contentRow}>
        <View style={styles.locationWrap}>
          <Ionicons name="location-outline" size={14} color={Colors.textSecondary} />
          <Text style={styles.locationText} numberOfLines={1}>{hotel.location}</Text>
        </View>
        <Text style={styles.price}>{formatPricePerNight(hotel.pricePerNight)}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: Spacing.cardRadiusLarge,
    backgroundColor: Colors.card,
    overflow: 'hidden',
    shadowColor: Colors.black,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  image: {
    height: Spacing.hotelCardImageHeight,
    width: '100%',
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 64,
    backgroundColor: Colors.imageOverlay,
  },
  name: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 78,
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  favBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    borderRadius: 14,
    backgroundColor: Colors.ratingStar,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  badgeText: {
    marginLeft: 4,
    color: Colors.white,
    fontWeight: '700',
    fontSize: 12,
  },
  contentRow: {
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  locationText: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginLeft: 4,
    flex: 1,
  },
  price: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
});
