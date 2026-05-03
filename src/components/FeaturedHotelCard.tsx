import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/colors';
import { Spacing } from '@/constants/spacing';
import { Hotel } from '@/types';
import { formatPricePerNight } from '@/utils/formatters';

import { useFavorite } from '@/hooks/useFavorite';

type FeaturedHotelCardProps = {
  hotel: Hotel;
  onPress: () => void;
};

export const FeaturedHotelCard = ({ hotel, onPress }: FeaturedHotelCardProps) => {
  const { isFavorite, toggleFavorite } = useFavorite(hotel);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={hotel.imageUrls[0]} style={styles.image} contentFit="cover" />
      <View style={styles.overlay} />
      <View style={styles.topRow}>
        <Text style={styles.name} numberOfLines={1}>{hotel.name}</Text>
        
        <Pressable style={styles.favBtn} onPress={toggleFavorite}>
          <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={18} color={isFavorite ? '#FF4444' : Colors.white} />
        </Pressable>

        <View style={styles.badge}>
          <Ionicons name="star" size={12} color={Colors.white} />
          <Text style={styles.badgeText}>{hotel.rating.toFixed(1)}</Text>
        </View>
      </View>
      <View style={styles.bottomRow}>
        <View style={styles.locationWrap}>
          <Ionicons name="location-outline" size={14} color={Colors.white} />
          <Text style={styles.location}>{hotel.location}</Text>
        </View>
        <Text style={styles.price}>{formatPricePerNight(hotel.pricePerNight)}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: Spacing.featuredCardHeight,
    borderRadius: Spacing.cardRadiusLarge,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    backgroundColor: Colors.imageOverlay,
  },
  topRow: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    flex: 1,
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
    marginRight: 8,
  },
  favBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  badge: {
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
  bottomRow: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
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
  location: {
    color: Colors.white,
    marginLeft: 4,
    fontSize: 13,
  },
  price: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 13,
  },
});
