import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = { rating: number };

export const RatingBadge = ({ rating }: Props) => {
  return (
    <View style={styles.wrap}>
      <Ionicons name="star" size={12} color={theme.bgWhite} />
      <Text style={styles.text}>{rating.toFixed(1)} Star</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: theme.starYellow,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  text: {
    marginLeft: 4,
    color: theme.bgWhite,
    fontSize: 12,
    fontWeight: '700',
  },
});
